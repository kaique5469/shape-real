# Decisões

Escolhas que divergem da spec do lote ou que não são óbvias pelo código. Uma entrada por decisão, com data e motivo.

## 2026-11-22 — Textos de sugestão de carga encurtados para caber em 2 linhas a 360 px

A spec de "por que esse peso" pede textos literais e, no mesmo item, "no máximo 2 linhas a 360 px". Medido com a
fonte do app (Archivo 600, 14/20 px, parágrafo de 310 px), três textos passavam de 2 linhas. Venceu a regra das 2 linhas:

- Salto grande: "Salto grande (14 → 16 kg): abaixo de 10 reps no início é normal. Mantenha 16 kg."
- Retorno após pausa: "Faz 18 dias sem este exercício: volte com 36 kg e reencontre o ritmo." (vale para carga,
  peso extra, ajuda do graviton e "sem forçar"; o pior caso, "120 dias" com "67,5 kg de peso extra", fica em 2 linhas).
- Cargas variadas: "Cargas variadas: repita o esquema e tente mais 1 rep na série mais pesada."

## 2026-11-22 — Guarda de digitação mede contra a mediana de todas as séries

A spec dizia "1,5× a mediana das outras séries". Com 3 séries, isso fazia uma única série mais leve (4/40/40 ou
aquecimento 15/50/50) derrubar as duas séries reais e a sugestão virar 4 ou 15 kg. Agora a série é ignorada só se passar
de 1,5× a mediana de todas as séries do registro e se for minoria. Série mais leve nunca é tratada como erro.

## 2026-11-22 — Retorno após pausa: o Hoje não promete "10%"

O motor continua sugerindo ~90% da carga, arredondado para baixo até uma carga que existe. Em máquina de anilha com
degrau de 10 kg e carga baixa (leg press a 40 kg), isso dá 30 kg (25% a menos). Em vez de criar exceções de
arredondamento, o aviso do Hoje passou a dizer "Hoje as cargas sugeridas vêm mais leves." sem número.

## 2026-11-22 — Diálogo "Você preencheu N séries sem marcar" sempre com 3 botões

A spec pede os 3 botões mesmo sem nenhuma série marcada. "Finalizar sem elas" continua visível; sem nenhuma série
marcada, o toque mostra "Marque pelo menos uma série como feita para salvar o treino." (nada é salvo vazio).

## 2026-11-22 — Lembrete de cópia: "nunca fez" conta a partir da criação do perfil

A spec diz "só quando houver 14 dias ou mais sem cópia". Contar "nunca" como atrasado mostrava o lembrete no primeiro
dia, logo depois do 1º aluno real. Quem nunca fez cópia vê o lembrete em Hoje e em /alunos 14 dias depois da criação
do perfil (com os dados relevantes de sempre). Em Conta a linha continua aparecendo sempre.

## 2026-11-22 — Autorização de saúde sem origem não vale em perfil de aluno

Versões anteriores gravavam `consentHealthAt` sozinhas em todo aluno cadastrado pelo personal (`managedBy`) e em toda
ficha recebida por link (`remoteCoach`). Nesses perfis, data sem `consentSource` não conta como autorização: o checkbox
começa desmarcado e o personal (ou o aluno, em Conta) confirma de novo. No perfil próprio, a data sem origem continua
valendo, porque só era gravada pelo checkbox do onboarding ou de Conta. Nada é apagado do armazenamento.

## 2026-11-22 — /abrir no Safari do iPhone sem perfil: card só informativo

O card "Usa o Shape Real pela tela de início?" deixou de ter o botão "Salvar aqui mesmo". O caminho principal fica
igual ao do Android: texto de autorização logo acima de "Salvar no meu celular" (com aria-describedby) e "Sem cadastro…".

## 2026-11-22 — Botões − e + das séries continuam com 32 px de largura a 360 px

A linha da série tem, em 310 px, número, carga, reps e ✓ (44 px). Com − e + de 44 px nas duas células, o campo de carga
ficaria com 26 px e "102,5" (43 px em negrito) seria cortado. Os botões ficam com 32 × 48 px no celular e 40 px a partir
de sm. O "Fechar" dos diálogos passou para 44 × 44 px.

## 2026-11-23 — Revisão de UX externa: o que entra nesta rodada

Entram só os itens de UX marcados como "agora" na spec consolidada (U1–U8), menos o U7c, que vai junto com o
questionário de anamnese (os arquivos dele são reescritos lá). O questionário em si é a próxima rodada. Ficaram
rejeitados pelo dono: "Conferido pelo personal", abas "Meu plano/Diário", recorde dourado, "Salvar e enviar" e o
rodapé compacto ligado ao foco. As entradas abaixo são as decisões de UX desta rodada, escritas de uma vez.

## 2026-11-23 — Série: caixa vazia no pendente, preenchida sinalizada no controle, recorde verde com selo

O pendente mostrava um ✓ preto numa borda de 1,93:1, com cara de feito: passa a caixa vazia com borda `field`. A
série preenchida e sem ✓ ganha borda `iron` no controle e a descrição "Preenchida, falta marcar"; os valores
continuam em `suggest`, porque o preto dos valores significa "registrado" (pintar de preto aumentaria o "esqueci de
marcar"). Recorde = ✓ verde de concluído + selo de troféu em `record`: uma aparência só para "feito".

## 2026-11-23 — Remoção no ⋯, com confirmação só quando há dado em jogo; Desfazer adiado

"− Série" e "Remover" saem da linha do exercício (eram 4 botões iguais e apagavam série feita sem perguntar) e vão
para o ⋯. Confirma só quando há série digitada ou marcada; vazio sai na hora. A barra "Desfazer" fica adiada: seria
mais uma faixa num rodapé que já cobre até 237 px e ruído na ação mais frequente. Reabre se `remocao_cancelada`
mostrar que os diálogos pegam muita remoção por engano.

## 2026-11-23 — Grupo de bi-set fixado no rascunho no início do treino; avanço só com o exercício completo

Os grupos eram recalculados a cada render: removido um membro, o app inventava um par ("Faça em sequência com
Abdominal supra"). Agora o grupo é gravado no rascunho quando o treino começa; grupo que ficou com um exercício é
"desfeito neste treino" (descanso normal). Marcar a última série com outras pendentes não fecha mais o exercício.

## 2026-11-23 — Valor digitado acima de 999 não é aceito nem gravado como 999

Com a seleção do Safari falhando, "30" + "35" virava "3035" e o app gravava 999 sem aviso. Número que a pessoa não
digitou não pode ser gravado: o campo volta ao valor anterior e avisa "Acima de 999 não é aceito.". O + continua
parando em 999.

## 2026-11-23 — Estados de envio descrevem o que o aparelho viu; "Conferido pelo personal" rejeitado

Sem servidor, o app só sabe que houve o toque em "Enviar no WhatsApp" ou a cópia da mensagem, e quando. Os textos
dizem isso ("Envio iniciado às 18:40", "Mensagem copiada às 18:40") e nunca "enviado para", "aberto no WhatsApp",
"chegou" ou "conferido". "Recebido" só com evidência (o treino de volta com a versão da ficha). Recibo dentro do app
e a inferência "não está no app" ficam para a próxima rodada, por gatilho.

## 2026-11-23 — Um registro só do envio da ficha: `sr:sent:{aluno}:ficha`, gravado no toque

Decisão do dono e do tech lead, acima da spec da anamnese (D-27, `program.sharedAt`): o envio da ficha e da dieta
fica num registro único no aparelho do personal, `sr:sent:{alunoId}:ficha` = `{ at, via, programAt, dietAt }`,
gravado no toque de envio (`markFichaPrepared`). Não existe `program.sharedAt`. Motivos: o editor grava a ficha
inteira a partir do próprio estado e apagaria `sharedAt` no próximo "Salvar ficha"; o registro guarda também a versão
da dieta; e não pede coluna na nuvem para um dado só do modo local. A versão é por conteúdo (o `updatedAt` que vai no
pacote e volta como eco com os treinos), não pelo `sentAt` do pacote, que muda a cada abertura do diálogo. Um bloco
`ficha` malformado no link de treinos é ignorado sem recusar o link. O marcador `sr:sent:@desde` diz desde quando o
aparelho registra envios e fica fora da cópia de segurança: num aparelho novo, o que é mais antigo vira "sem
informação" em vez de "não enviada". "Apagar dados deste aparelho" apaga todas as chaves `sr:sent*`; remover um
aluno apaga as dele.

## 2026-11-23 — `updatedAt` da ficha e da dieta = edição de conteúdo

Finalizar treino, copiar a carga que o aluno fez e restaurar a cópia gravam com `keepUpdatedAt`; enviar não grava
nada na ficha. Sem isso, a ficha "mudaria" depois de cada treino e o registro de envio afirmaria uma versão nova que
ninguém editou. A opção entrou no contrato do repositório (`saveProgram` e `saveDiet`, local e nuvem) já nesta
rodada, como a peça mínima que a fundação da anamnese faria. O rascunho do editor guarda a assinatura da versão de
partida, para não voltar por cima de uma carga espelhada depois.

## 2026-11-23 — Conteúdo alterado no aparelho do aluno não leva nome nem CREF do personal

Ficha ou dieta ajustada pelo aluno (`adjustedAt`, só no aparelho dele e descartado no link) sai no texto e na
impressão como "Ajustada em 24/11/2026 a partir da ficha de Rafael Nunes.", sem a assinatura nem o CREF: o conteúdo
já não é o que o personal prescreveu.

## 2026-11-23 — Dieta: "Metas do dia" × "Total do cardápio", sem barras e sem cor de estado

As barras e o vermelho de "passou" faziam o total do cardápio parecer o que a pessoa já comeu. A tela separa as
metas do dia do total do cardápio, sem comparação na leitura; nenhum número de dieta usa cor de estado. No ajuste do
plano do personal só as refeições mudam. O analisador não grava o texto e não manda a nota à medição (o `score` sai
de `diet_analyzed` e é descartado mesmo se uma tela antiga mandar). Diário alimentar e abas "Meu plano/Diário" ficam
de fora; a próxima refeição (com tolerância de 30 min) vem depois, com dado de uso.

## 2026-11-23 — Fila do personal: sem ficha nunca vira "Chamar … Se treinou"

Aluno sem ficha entrava como "sem notícias" com "Se treinou, me manda pelo app". Agora não entra no "Chamar". Para
quem nunca mandou treino, as notícias contam de max(vínculo, criação da ficha). "Revisão combinada para hoje" não é
motivo: na anamnese, reavaliação = fim da validade da ficha, que já aparece como ficha vencendo ou vencida.

## 2026-11-23 — Evolução e relatório: "Antes e agora" × "Primeiro e último registro"

"Antes e agora" só para o aluno com marca nos últimos 14 dias; senão, "Primeiro e último registro". Tipos de
progresso (força, repetições, tempo, ajuda, duplo); nada de 1RM acima de 12 repetições; marca com mais que o dobro
da maior válida anterior fica fora (mesma trava do recorde). O relatório usa só força, com a mesma comparação. A
observação do personal na Evolução fica adiada, com critério de volta.

## 2026-11-23 — Cores: vermelho vivo é marca, anilha e recorde; atenção é âmbar; destrutivo e erro são vinho

Identidade e recorde dividem o vermelho (#d3241c) e se distinguem pela forma: recorde sempre com troféu + palavra
(`RecordMark`); recorde dourado rejeitado (o amarelo já é atenção e seleção, e o dourado que passa no contraste vira
marrom). Atenção = âmbar (ícone `warn-ink`, texto `iron`). Destrutivo, erro e bloqueio de segurança = vinho
(`danger`), sem preenchimento e com ícone. A variante de botão `record` deixou de existir: "Finalizar treino" e
"Parar" são `primary`, "Enviar para {personal}" no resumo é `inverse`. O `Segmented` continua preto. Borda de campo =
`pencil` (`field`, 3,39:1 no papel e 3,02:1 no chalk; o tom proposto antes falhava no chalk). Foco em superfície
escura = chalk, por uma regra fora de `@layer`; todo `Dialog` declara `data-surface="light"` para o azul voltar. Os
níveis de alerta do questionário ficam mapeados nos tokens (vermelho → `danger` com `data-alert-level="stop"`,
laranja e amarelo → `warn`, azul → `info`, cinza → neutro), sem token laranja: os laranjas que passam no papel ficam
a 1,0–1,5:1 do vinho e do âmbar e só a matiz os separaria. A frente da anamnese confirma quando implementar.

## 2026-11-23 — Celular: campos com 16 px; rodapé compacto ligado ao foco rejeitado

Campos com 16 px de letra (abaixo disso o iPhone amplia a tela ao tocar) e `touch-action: manipulation` nos controles
(o + da carga não dá zoom em toques rápidos; a pinça continua). Botão `sm` com 44 px em tela de toque. Barras fixas
usam `bottom-nav-safe` (menu de baixo + área segura). O rodapé compacto ligado ao foco foi rejeitado: perde o toque
no ✓ com o teclado aberto. `interactive-widget` não é declarado. Os botões − e + da série somem abaixo de 360 px (a
partir de 360 continuam como na entrada de 22/11).

## 2026-11-23 — Datas de estado em dd/mm nos dois aparelhos; impressão DD/MM/AAAA

A mesma data aparece igual para o personal e para o aluno ("versão de 10/11") e cabe a 360 px. Hora em HH:MM no fuso
do aparelho (`fmtTime`). Impressão com "Válida até DD/MM/AAAA" (`validityEnd`, a mesma conta de `programValidity`).
As telas antigas com "20 de nov" não mudam nesta rodada. O modelo continua impresso com "Validade: N semanas": as
cópias contam a validade da própria criação, e uma data a partir da criação do modelo seria falsa.

## 2026-11-23 — Teste de uso de cor com lista PENDENTE

`src/lib/ui/color-usage.test.ts` aplica as regras de cor (a–f da U7) a todas as telas e começa verde com uma lista
PENDENTE explícita dos arquivos ainda não convertidos, cada um com o item que o converte. Cada item tira o seu
arquivo; o teste falha se uma entrada ficar sobrando. Ficam pendentes com motivo ao fim desta rodada: os arquivos do
U7c (página do aluno, /receber, colar link, envio por texto da ficha, app no celular e cadastro do aluno), que vão
com a rodada do questionário. O "52,5" da ilustração do /entrar, que estava sem dono, foi convertido na integração
(`text-brand` + `data-brand`, mesmo hex, sem mudança visual) e saiu da lista.

## 2026-11-23 — "Salvar e enviar" rejeitado; um controle de envio por vez

Depois de salvar, a barra do editor mostra o envio OU uma frase de próximo passo, nunca os dois, e o painel do fim
mostra só as linhas de situação. Modo compacto do editor, frase de resumo das alterações e lista "o que mudou" ficam
adiados, com gatilhos na spec.

## 2026-11-23 — Medição: eventos novos com propriedades fechadas no tipo

`diet_adjust_started`, `evolution_compare_shown` e `workout_resumed` entram na união de eventos com as propriedades
fechadas no typecheck (`StrictEventProps`): chave ou valor fora da categoria não compila. Os eventos que já existiam
ganham as chaves novas por contrato (`EXTRA_PROPS` e os tipos de categoria em `analytics.ts`), sem mudar a assinatura
de quem já chama. Só contagens, booleanos e categorias; nunca nome, telefone, carga, texto digitado ou dado de saúde,
nem derivado (por isso o `score` de `diet_analyzed` é descartado na saída).

## 2026-11-23 — Treino não enviado: "Você ainda não enviou este treino para Rafael."

A tabela da U2 dizia "Este treino ainda não foi enviado para Rafael.". O texto casa com a guarda contra "enviado para"
(testes e aceite da própria U2), que existe para nenhum estado afirmar entrega. A frase em primeira pessoa diz o mesmo
sem a forma proibida.

## 2026-11-23 — Situação do envio da ficha: o que pede ação vem primeiro

No detalhe (D) do envio da ficha, a ordem é: dieta mudou, dieta ainda não foi, eco antigo e, por último, "A
confirmação aparece quando…". A U2 punha o eco antigo e a confirmação antes da dieta. A linha da página do aluno é
sempre uma das linhas do diálogo; com a ficha em dia e a dieta não, ela mostra a linha da dieta, e não a manchete
("Mensagem com a ficha atual copiada…" com a dieta nova ainda não enviada seria falso).

`ficha_link_sent.situacao`: `nunca` = nada do que vai no link tinha ido; `repetido` = tudo já tinha ido (inclui
`confirmado`); `mudou` = algo mudou ou entrou depois do último envio; `sem_info` = conteúdo anterior ao registro.

`useFichaLink(student, enabled, opts?)` é a peça da anamnese (§8.6) com o mesmo nome e a mesma chamada de dois
argumentos; o 3º, opcional (`{ where, version }`), leva a medição e refaz o link depois de salvar. Sem
`program.sharedAt`: o toque grava só o registro `sr:sent:{aluno}:ficha`.

## 2026-11-23 — Eco da versão: só com o mesmo personal e o mesmo aluno

O eco (`ficha` no pacote de treinos) só é gravado em `/receber` quando o personal do pacote é o deste aparelho e o
aluno do pacote é o escolhido no painel. Escolher outro aluno à mão gravaria a versão da ficha de outra pessoa. O
"veio com a versão antiga" (`staleEcho`) vale para o item da manchete: a ficha, ou a dieta quando o aluno não tem
ficha. Treino igual ao que já está no painel (`sameSession`, que trata `null` como campo ausente) não é gravado de
novo e conta como "já estava no painel", nunca como "atualizado". Com um treino só, o título de `/receber` fica no
singular ("Este treino já está no painel de Juliana").

## 2026-11-23 — Editor: a barra depois de salvar não fecha com um envio feito por ela

Envio pela barra: o botão sai da barra, no lugar da frase aparece o estado do toque ("Mensagem copiada às 09:41…") e
o botão do painel volta. Sem diálogo, fechar a barra apagaria a única confirmação perto do toque, e fechar durante o
clique desconectaria a âncora antes de o navegador abrir o WhatsApp. A barra fecha na próxima alteração e em
"Fechar resumo". Na barra, "Copiar" fica só com o ícone abaixo de 640 px (nome acessível "Copiar mensagem"), para a
barra da chegada do gerador ficar com 190 px ou menos. O envio do editor usa o rótulo da anamnese, "Enviar link no
WhatsApp" (os aceites da U5 diziam "Enviar para o celular de Juliana"), e o texto pelo WhatsApp vira o secundário
"Mandar como texto" em "Outras formas": um verde só no painel.

## 2026-11-23 — Relatório e gráficos: "Melhor", sem "+0%" e eixo legível

O relatório mostra Antes e Melhor (a melhor marca válida do período), com o título "Exercícios que melhoraram" e
"não melhorou" no lugar de "manteve a carga", que era falso para quem caiu. Quando o % arredonda para 0 num exercício
que melhorou, aparece a diferença em kg ou reps ("+0,2 kg"); "+5 reps" usa o mesmo destaque do "+17%". Nos gráficos,
o vão mínimo de 56 px entre rótulos do eixo X conta sobre a área entre o primeiro e o último ponto (contar sobre a
largura inteira encostava rótulos a 640 px); o gráfico deixa a página rolar sob o dedo (`touch-pan-y`) e um toque
mostra o valor. `evolution_compare_shown.suspect` = alguma marca suspeita no exercício, não só a última. O atalho
"Comentar com {Nome} no WhatsApp" no cartão fica adiado com a observação do personal: seria a quinta entrada de
WhatsApp do personal sem evidência de pedido, e a medição que o reabriria já existe sem botão novo.

## 2026-11-23 — Desvios da spec nesta rodada (integração)

Registro único dos desvios que as trilhas fizeram e a integração conferiu. Cada um tem teste ou conferência no
navegador; os que já têm entrada própria acima não se repetem aqui.

**Sessão.** O selo de recorde no ✓ feito é desenhado na própria sessão (`data-record`, `bg-record`, troféu branco),
sem variante nova no `RecordMark`: a variante `icon` poria troféu vermelho sobre o verde (1,09:1). O hover da série
pendente escurece o fundo, não a borda (borda `iron` é o sinal de "preenchida"). A rolagem depois do ✓ que abre outro
exercício vai até a 1ª série pendente dele, não necessariamente a 1ª. `remocao_cancelada` conta qualquer fechamento
sem confirmar (Manter, X, Esc, fundo). Acima de 999: o campo volta ao valor que tinha quando recebeu o foco (o "303"
do meio também não foi querido), o aviso aparece já ao digitar e some na próxima edição da linha; `selectAllSoon`
seleciona de novo no 1º `mouseup` depois do foco, porque só o `setTimeout(0)` deixava "3035" no toque.
`workout_resumed` sai em todo rascunho reaberto. No resumo, a nuvem e o "Ver como aluno" mostram só "Treino
concluído" (nunca "salvo neste …"); a ficha só é regravada quando alguma carga muda, e exercício repetido no treino
leva a maior carga feita. O ícone de "Semana N seguida" continua `plate-yellow` (decoração no escuro, sem token). O
plano B do teclado do iPhone (`visualViewport`) só entra com evidência de aparelho real.

**Envio.** `SendToCoach` fixa os treinos ao abrir o diálogo e avisa `onSent(via, at)`; a faixa do Hoje e o botão do
Histórico continuam montados depois do toque, para a cópia não fechar o diálogo no meio. "Excluir treino" usa
`text-danger!` (no CSS gerado, o `text-iron` do ghost viria depois). `useFichaDelivery` mora em `use-ficha-link.ts`
(reexportado por `transfer-share.tsx`). O botão "Avisar … que recebi" e o recibo ficam para a próxima rodada, como a
spec manda. Os links reais de antes da U2c estão colados em `transfer.test.ts` (abrem com `TRANSFER_VERSION` 1).

**Dieta.** "Para mudar, fale com Rafael." e "Se Rafael mandar…" no lugar de "ele": o aparelho não sabe o gênero do
personal. A nota do painel é "Texto e PDF não atualizam o app de Juliana." (o painel também imprime). "Sem mudança" é
medido pelas refeições (50 → 250 → 50 não marca ajuste). "Ver como aluno" e a nuvem nunca gravam `adjustedAt`
(mesma regra da ficha). Na edição do plano próprio, "Cancelar" com alterações pergunta "Descartar as alterações?".
`section_viewed` da dieta vai sem `proxima` (a próxima refeição é a U3d, adiada). O painel de envio da dieta é
próprio (`SendDietPanel`) e não usa o `SendFichaLink` do editor: aquele só habilita com ficha ativa e bloquearia aluno
só com dieta; os dois usam o mesmo `useFichaLink` e os mesmos textos. Só macros abaixo da meta: "Abaixo das metas em
proteína." (a forma curta só depois de "Acima das metas em …").

**Ficha e editor.** A assinatura do rascunho usa a unidade gravada para exercício próprio (`custom_*`): a biblioteca
dele chega depois da página e não pode invalidar o rascunho. Toda ficha com `adjustedAt` sai sem a assinatura do
personal; a linha "Ajustada em …" só na ficha recebida. Ficha recebida inativa não diz "passa a valer no lugar
desta" (a nova substitui a ativa). Ficha inativa vence "aluno de exemplo" no próximo passo da barra. Fechar a barra
leva o foco ao contêiner dela; "Tornar ativa" fecha a barra. O diálogo de envio da página do aluno manteve a abertura
("no celular dela/dele").

**Evolução e relatório.** O caso "3×12, 3×17, 3×15 → melhor nenhuma" da U6 §5.2 contradiz a R-9: vale a R-9 (3×17 é
a melhor marca). O relatório olha o histórico até o fim do período; sem nenhuma linha, só "Nenhum exercício com carga
melhorou no período.". O eixo X do gráfico de barras também usa o vão de 56 px (a 360 px, 4 das 8 semanas têm
rótulo; o toque mostra cada uma) e a legenda do ponto em foco passou a dd/mm. Com um registro só, o cartão usa o título
da R-14 e "Primeiro registro · dd/mm". `trackedExercises` saiu de `progression.ts` (sem uso).

**Fila do personal.** O ícone da pendência fica na linha do texto (numa coluna à parte, "Sem notícias há 12 dias ·
último treino recebido em 11/11" ia a 3 linhas a 360 px). `programLine`, `topReason` e `pendingText` ficam no lugar de
`attentionOf`/`reasonText` da U4 §4; a U4b pode absorvê-los. A caixa da fila continua `plate-yellow`/`plate-blue-ink`
até a U4b. Uma busca antiga não filtra a lista quando o campo de busca não aparece (menos de 7 alunos).

**Acabamento.** A caixa de cópia atrasada usa os tokens de atenção (`warn-line`, `warn-surface`, ícone `warn-ink`); em
Conta, a linha curta vale em qualquer largura. Selo BETA e faixa de demonstração em `warn-fill` (mesmo hex). Os chips
de músculo das preferências e o botão da faixa de demonstração ganharam 44 px no toque, fora da lista do aceite A8. A
barra de progresso e o selo de exercício completo da sessão continuam verdes cheios (`bg-done`, já eram verdes).

**Fica para a rodada do questionário (U7c).** `program-generator.tsx` continua com `sticky bottom-20` (o grep do aceite
U8 A6 ainda encontra essa linha), e o selo "N recordes" da página do aluno continua `bg-plate-red` sem `data-record`:
os dois arquivos são reescritos pela anamnese.

## 2026-11-26 — Correções da revisão da rodada (estado, privacidade, 360 px, números)

**Apagar dados deste aparelho (modo local).** Passa a usar `wipe()`, como "Apagar tudo e recomeçar": no modo local,
"dados deste aparelho" é o aparelho inteiro. `deleteAccount` apagava só o próprio perfil e deixava, no aparelho do
personal, perfis, fichas, treinos, medidas e dietas dos alunos (órfãos e invisíveis) e as chaves `sr:sent*`; no da
aluna, o rascunho do treino com cargas e o perfil do personal. `wipe()` agora também apaga `sr:draft:*`. Depois de apagar, a página recarrega em "/" (`location.assign`, como
"Apagar e recomeçar"): nada da memória da página sobrevive, e o painel não disputa a navegação mandando para /entrar.
Na nuvem continua `deleteAccount`. Teste: `local.apagar.test.ts`.

**Eco da versão (U2c) com ajuste no celular do aluno.** O aluno só ecoa o que continua igual ao recebido
(`echoFor`): a ficha, se a ativa é do personal e não tem `adjustedAt`; a dieta, nas mesmas condições. O eco prova a
versão recebida, não o conteúdo em uso; sem o filtro, o personal lia "está com a ficha e a dieta atuais" enquanto o
celular dela dizia "ajustado por você". Não entrou o campo `ajustada` sugerido na revisão (com o texto "Juliana
ajustou a ficha no celular dela"): o celular da aluna promete "Os ajustes ficam só neste celular e não aparecem para
Rafael", e contar ao personal que houve ajuste contradiz isso; mudar essa promessa é decisão do dono. Sem texto novo:
quando um treino registrado depois do envio vem com eco mas sem a versão do item da manchete (`headMissingFromEcho`),
a promessa "A confirmação aparece quando … mandar o próximo treino" sai. Resíduo aceito: com ficha E dieta ajustadas
o pacote vai sem eco nenhum (como um link antigo), nada é registrado e a promessa continua. Teste:
`transfer.u2c-ajuste.test.ts`.

**Link só com dieta (U3c).** /abrir diz "sua dieta chegou." e "Atualizar minha dieta"; salvar leva a
`/hoje?dieta=1` ("Dieta salva neste celular." + "Ver a dieta"), nunca "Ficha salva". No Hoje do modo local, o vazio
com personal passou de "Seu personal ainda não enviou a ficha" (afirmava o outro lado) para "Nenhuma ficha de Rafael
neste celular ainda" / "Quando a ficha de Rafael chegar pelo link, ela aparece aqui…"; na nuvem o texto antigo fica
(lá o servidor sabe). A mensagem do WhatsApp sem ficha diz "para guardar e consultar quando quiser" em vez de "para
treinar, registrar as cargas e me mandar cada treino".

**Foco atrás do menu e das barras fixas (WCAG 2.4.11).** `html:has([data-bottom-nav])` abaixo de 64rem ganha
`scroll-padding-top: 4rem` (cabeçalho h-14 + 8 px) e `scroll-padding-bottom: calc(5.5rem + área segura)` (menu +
8 px). As barras "Salvar ajustes"/"Salvar dieta" e "Salvar ficha" usam `useStickyBarScrollPadding` (hooks.ts): o
padding de baixo é o `bottom` calculado da barra + a altura dela + 8 px, medido por ResizeObserver, e sai ao
desmontar. Lê o `bottom` da própria barra (5rem + área segura no celular, 1rem no lg) em vez da altura do menu: o menu
mede ~67 px e a barra fica a 80 px do pé. A sessão continua com o estilo inline dela. Fora da lista da revisão, mas
achado na mesma medição: a barra "Cancelar / Salvar ajustes" da dieta saiu do bloco do cardápio para o contêiner da
tela. Dentro dele, ela só grudava depois de rolar (o bloco começa abaixo das metas) e, ao abrir o ajuste no topo da
página, ficava inteira atrás do menu de baixo (685–741 com o menu em 673–740); agora fica em 604–660 desde o início.

**Painel de envio da dieta.** "Texto no WhatsApp" virou "Mandar como texto", o mesmo rótulo do editor (spec-ux §2).
A única diferença que sobra entre os dois painéis é a nota ("Texto e PDF" × "Texto, PDF e planilha": a dieta não tem
planilha).

**Números da Evolução e do relatório.** A % do 1RM (`markDeltaPct`) e a ordem do relatório (`gain`) saem do 1RM sem
arredondar (`e1rmRaw`), com corte do resíduo de ponto flutuante: o mesmo +1 rep a partir de 10 dava +2% ou +3%
conforme a carga. O "1RM ~27,3" mostrado continua arredondado. Com a primeira e a última marca idênticas, o cartão
não mostra "Força estimada (1RM): menos de 1% de diferença" (a linha de cima já diz "Mesma carga e mesmas reps"). O
eixo Y não usa passo 0,25 (abaixo de 1, só 1, 2 e 5 × 10^k): peso com 1 casa não ganha eixo com 2. Testes:
`report.u6a-pct.test.ts`, `evolution.u6c-indicador.test.ts`, `chart-scale.u6b-decimal.test.ts`.

**Textos fora do literal da U6 §3.3 A.** No lugar do gráfico: duplo → "Com carga e repetições no mesmo exercício, não
dá para fazer um gráfico só. Compare pelos registros abaixo." (tempo: "Com carga e tempo…"); reps altas → "A maioria
dos treinos passou de 12 repetições, e aí a força estimada deixa de ser confiável. Por isso não há gráfico: compare
pelos registros abaixo.". O literal afirmava que carga e reps "mudaram juntas" quando só uma mudou, e negava a força
estimada logo abaixo de um 1RM válido (duas marcas de 12 reps).

**Acabamento.** Selects Descanso, Contagem e Técnica do editor em 16 px (sem `text-sm`, R13 da U8). Logo de /receber
e /abrir com 44 px de altura. Cartão do relatório no resumo do aluno: "exercícios que melhoraram". Em `leitura_metas`
a dieta não mostra "Cardápio de Rafael · versão de …" (contradizia "sem cardápio por refeição").

## 2026-11-26 — Questionário inicial: entradas 1 a 27 da spec da anamnese (§17)

Registradas pela fundação (F0) de uma vez, com a numeração da spec (`spec.md §17`), para a spec e as trilhas citarem
"entrada N". A data de cada uma é a da decisão. Onde o código mudou depois da spec (rodada 1 de UX), a entrada diz o
que vale agora.

1. **2026-11-23 — "Questionário inicial" na interface; `anamnese` no código.** Motivo: a Res. CFM 2.416/2024 chama
   de ato médico a anamnese da história clínica.
2. **2026-11-23 — PAR-Q literal do Anexo I (7 perguntas) e termo opcional por caixa de confirmação.** Motivo: texto
   conferido na Alesp; a lei condiciona a matrícula, não o envio; nome digitado não traz ganho no beta.
3. **2026-11-23 — Alertas em 4 níveis; vermelho trava o gerador assistido até a liberação; laranja abre porta com
   "Seguir mesmo assim"; PAR-Q 5 ou 6 isolado não abre porta.** Motivo: diretriz do ACSM e calibragem contra excesso
   de encaminhamento. Confirmada pelo dono (entrada 19, pergunta 1).
4. **2026-11-23 — `intensityCap` no lugar de `cautious`; vale para a ficha inteira e é desligável no gerador.** Motivo:
   `conservative` só age no 5×5; o motor não tem fases.
5. **2026-11-23 — Mescla por campo: treino e medidas mantêm o personal; sexo e ano usam o aluno; nas limitações, o app
   junta e tira só os termos que ele mesmo pôs (`limitacoesDoQuestionario`); autorização original mantida.**
6. **2026-11-23 — Texto livre não entra em Limitações; parte de cima das costas fora do motor.** Motivo: a regex de
   lombar do gerador casa "coluna" e "dor … costas".
7. **2026-11-23 — Respostas voltam comprimidas, sem cifra, com aviso explícito; cifra no próximo lote, depois de teste
   em aparelhos.** Confirmada pelo dono e pelo tech lead em 26/11: o link de respostas é comprimido como o da ficha, e o
   texto de autorização avisa que quem tiver o link consegue ler as respostas.
8. **2026-11-23 — "Montar dieta" condicionado ao jeito de trabalhar; passo clínico de nutricionista sempre acima.**
   Motivo: Lei 8.234/1991. Confirmada pelo dono (entrada 19, pergunta 2): para quem encaminha ao nutricionista ou tem
   parceiro, some só o PASSO; a aba Dieta continua.
9. **2026-11-23 — Novo `ConsentSource: "aluno_questionario"`; `CONSENT_TEXT_ID = "c1"`.** No preenchimento junto, a
   origem é `"personal"`.
10. **2026-11-23 — Primeiro lote só com condutas FATO; alertas de precaução podem ser HIPÓTESE e são rotulados.**
11. **2026-11-23 — Preencher junto em `/questionario?aluno=` (rota estática, offline); sem rede, o fim do junto também
    fica em `/questionario`.**
12. **2026-11-23 — A divisão da ficha não é perguntada no jeito de trabalhar: padrão aprendido (Entrega 2) e "Divisão
    preferida" em Conta.**
13. **2026-11-23 — Base legal das respostas de saúde: consentimento (art. 11, I), mesmo com o art. 11, II, "f"
    disponível.** HIPÓTESE jurídica.
14. **2026-11-23 — PostHog em memória em `/questionario` com `#d=` e sem perfil de personal; IP descartado nessa
    página.** Motivo: o aluno do link não aceitou os termos do app; o personal no junto mantém o `distinct_id`. O
    `href` e os atributos de elemento já não saem (`instrumentation-client.ts`, commit `71741e0` e rodada 1): o track D
    só acrescenta o que falta (`ph-no-capture` nas telas do questionário, persistência em memória, IP).
15. **2026-11-23 — Cadastro rápido grava só nome e telefone.** Motivo: os padrões de treino gravados criariam
    diferenças falsas na mescla.
16. **2026-11-23 — Edição do aluno não grava padrões; Limitações com `maxLength` de 1.000.** Motivo: a edição gravava
    hipertrofia, iniciante, 3 dias, 60 min e academia sem ninguém escolher; teto do link da ficha.
17. **2026-11-23, adaptada em 26/11 — Envio da ficha: link como ação principal no editor e texto como secundário.** O
    `program.sharedAt` da spec NÃO existe: vale a entrada "Um registro só do envio da ficha" (23/11, acima). O toque
    grava `sr:sent:{aluno}:ficha` e o passo `enviar_ficha` lê esse registro (`PassosInput.envioFicha`, a
    `FichaDelivery` de `useFichaDelivery`). `saveProgram`/`saveDiet(…, { keepUpdatedAt })` já estão na interface, no
    modo local e na nuvem desde a rodada 1. `useFichaLink` mora em `src/lib/use-ficha-link.ts` (reexportado por
    `transfer-share.tsx`) e o painel do editor (`SendFichaLink`) já tem "Enviar link no WhatsApp" como ação principal
    e "Mandar como texto" como secundária.
18. **2026-11-23, substituída em 26/11 pela entrada 20 — Duas entregas e chave `questionario`.** As duas entregas
    continuam. A chave não fica mais restrita ao `/testar` e ao convite: vem ligada para todos (entrada 20).
19. **2026-11-23 — Aprovação do dono (passo F-1).** Resposta do dono ao resumo: "Veja tudo isso bote na ordem… só o
    que for válido você executa". Não há gate pendente. Respostas às perguntas da §19:
    1. Trava em "Gerar ficha com estas respostas" só no alerta VERMELHO, até o personal registrar a liberação; laranja
       abre a porta "Seguir mesmo assim"; "sim" isolado no PAR-Q 5 ou 6 só lembra o termo; montar a ficha do zero
       continua possível.
    2. Para quem encaminha ao nutricionista ou tem parceiro, some só o PASSO "Montar dieta"; a aba Dieta continua (com
       gatilho clínico, o aviso fixo na aba).
    3. Menores de 18 entram na Entrega 1: responsável obrigatório para enviar dados de saúde (sem ele, só "Enviar sem
       dados de saúde"), lembrete legal A-MENOR e, abaixo de 12 anos, faixa pedindo que o responsável preencha.
    4. Perguntas próprias do personal: não nesta entrega (Entrega 2).
    5. Revisão clínica: entrada 20.
20. **2026-11-26 — Revisão clínica da §16.1: RECOMENDADA, não bloqueia.** Decisão do dono e do tech lead. A revisão
    por um profissional de educação física com CREF e por um médico do esporte continua recomendada, mas não segura a
    Entrega 1. A chave `questionario` (`src/lib/flags.ts`) vem LIGADA PARA TODOS (`QUESTIONARIO_PADRAO = "todos"`) e
    existe para desligar rápido: `NEXT_PUBLIC_QUESTIONARIO=convite` no build volta ao `/testar` e ao convite
    (`/entrar?beta=questionario`); `=desligada` desliga para todos. Mitigação: textos de alerta só com fonte (PAR-Q
    literal do Anexo I da Lei SP 16.724/2018 e triagem do ACSM), e o resumo diz que não substitui a avaliação
    presencial. Quando a revisão acontecer, nomes, registros profissionais e data entram aqui.
21. **2026-11-23 — Medição do aluno do link por legítimo interesse (art. 7º, IX), só contagens e categorias, com aviso
    no rodapé e IP descartado.** HIPÓTESE jurídica.
22. **2026-11-23 — Calibragem: "pressão alta" e "artrose" como token só quando pedem; A-CIRURGIA azul; "sem treino
    regular" fora dos alertas; assoalho na gestante sem token de pós-parto.** Motivo: regras de população do gerador e
    fadiga de alerta.
23. **2026-11-23 — Respostas casam por `studentRef`; sem ref, pelo nome completo e com confirmação.**
24. **2026-11-23 — `readAnamnese` como única porta de leitura; versão nova ou dado danificado viram trava;
    restauração mantém a anamnese mais nova e une liberações.** Motivo: a restauração gravava o perfil como veio.
25. **2026-11-23 — Reavaliação "só a saúde" pergunta ano e sexo e herda as respostas de treino; idade ou sexo
    desconhecido mostram as perguntas de segurança.** Entrega 2.
26. **2026-11-23 — Eventos sem derivado de saúde: nada de `dorMais`, `modulos_n` pelo pedido, `dieta` e
    `nutricionista` fora de `next_step_clicked`.**
27. **2026-11-23 — WhatsApp aberto no toque, com o link montado antes; a regra "nunca `<a href>`" cai.** Motivo:
    Safari do iPhone; `href` já protegido (`71741e0`).

## 2026-11-26 — Fundação do questionário: o que mudou em relação à spec

**Medição com tipo fechado.** Os 12 eventos do questionário e o `link_dead_end_shown` entram em `StrictEventProps`
(como os da UX de 23/11), com as chaves em `EVENT_PROPS`; um teste de tipo garante que as duas listas batem. Por isso
as funções de `anamnese-events.ts` devolvem o tipo fechado de cada evento (não `TrackProps`), e as chaves novas de
eventos antigos têm tipo próprio (`ProgramGeneratedExtra`, `FichaLinkExtra`, `StudentCreatedExtra`). `evNextStep`
aceita também `"lembrar"` (a ação "Lembrar {aluno}"), que a spec lista como valor de `passo` mas não é um `StepId`.

**"Enviado sem saúde" também não sai por ausência.** No modo junto sem a autorização da boas-vindas, as partes `parq`,
`saude` e `dor` não existem: `evPartDone` devolve null para elas no junto, `secoesDoPedido` (base de `indice`) não
depende de `semSaude`, e `anamnese_sent.incompleto` não conta as partes de saúde deixadas de fora por falta de
autorização. Motivo: a spec §11.3 põe "enviado sem saúde" entre os derivados proibidos.

**Envio da ficha.** `PassosInput.activeProgram` perde `sharedAt` e o passo `enviar_ficha` lê `envioFicha:
FichaDelivery | null` (entrada 17). `Program.sugerido` entra tipado; o teste da assinatura da ficha passou a usar esse
formato no lugar do `sugerido: true` provisório. O `useFichaLink` da rodada 1 não foi recriado: a assinatura real é
`useFichaLink(student, enabled, opts?: { where?, version? })`, com `estado.programa`/`estado.dieta` como objetos,
`entrega`, `toque` e `aoEnviar(via)` devolvendo o toque.

**Itens da Entrega 2 nos esqueletos.** Ficam com a assinatura e retorno neutro, marcados "[E2] Não implementar na
Entrega 1": `diffAnswers`, `herdarDaAnterior`, `reconfirmarLiberacao`, `cuidadosNaFicha`, `proximaReavaliacao`,
`learnedSuggestion`, `aceitarSugestao`, `dispensarSugestao` e `evWorkStyleSuggestion`. Os tipos de dados da Entrega 2
(partes extras, reavaliação, perguntas próprias, letra maior, validade da liberação) ficam completos: são o formato do
link e do aparelho.

**Outros.** `QUESTIONARIO_DESDE` é provisório (2026-11-26, a data da fundação): a costura troca pela data de
publicação. `hasHealthData` passa a contar o questionário com saúde (`anamnese` sem `healthOmitted`). `CopyButton`
mudou para `src/components/copy-button.tsx` sem mudar o comportamento.

## 2026-11-26 — Questionário: desvios das trilhas, conferidos na costura

Registro único das leituras e desvios que as trilhas A a E fizeram em relação à spec da anamnese. Cada item tem teste
ou foi conferido no navegador (360 px). O que já tem entrada própria acima não se repete.

**Triagem, resumo e passos (A).**
- Leitura cautelosa onde o texto literal deixaria um caso sem alerta: a pergunta `orientacao` também aparece com
  "Prefiro falar pessoalmente"; A-GESTANTE dispara com a gestante sem resposta sobre o obstetra (com "Pular por
  agora" no junto, ela ficaria sem alerta nenhum); A-PRESSAO dispara quando a pergunta da pressão estava à vista e
  ficou sem resposta (conta como "Não sei").
- Uma liberação cobre o alerta se foi registrada depois de `receivedAt` (ou de `answeredAt` no modo junto), e não de
  `answeredAt` como diz §6.4: os dois tempos ficam no relógio do aparelho do personal; o relógio do celular do aluno
  não prende nem solta a trava. Lado seguro: liberação registrada entre a resposta e a chegada pede "Registre de novo".
- O ano é guardado entre 1900 e 2100 (o esquema do link); a faixa da tela, (ano atual − 100) a (ano atual − 10), é
  conferida no "Continuar" (`erroAno`). Um ano fora do esquema deixaria o perfil ilegível.
- O aviso da coluna só aparece com a pergunta `dorAlerta` à vista (dor na lombar ou nas costas altas): uma resposta
  antiga ainda não limpa não dispara alerta falso.
- O passo `liberacao` (e o selo "Liberação pendente") não dispara por A-SEM-TRIAGEM nem por A-PARQ-INCOMPLETO: esses
  têm passo próprio (triagem pessoalmente; completar o questionário), e o "Avisar" pediria liberação médica a quem só
  não autorizou.
- `motivoTetoModerado` devolve o título do alerta; com saúde omitida, "Sem triagem de saúde"; com `regular` sem
  resposta, "Sem resposta sobre treino regular" (nunca afirma "sem treino regular" sem evidência).
- `enviar_ficha` só aparece com `nao_enviado` ou `mudou`; "desconhecido" (conteúdo anterior ao registro) não afirma nada.
- Respostas ilegíveis: com "versao_nova", nenhum passo de questionário (o caso é atualizar o app); com "invalida",
  "Fazer o questionário inicial" e a ficha do zero. O termo do PAR-Q com idade desconhecida é pedido.
- Junto sem autorização: somem também peso e altura (são dados de saúde) e as opções "sem dor", barreira "dor" e
  motivo "médico/dor". O bloco 8 (`falta`) fica vazio na Entrega 1, com os blocos 4 a 9.
- Mantidos de propósito: o passo "Montar dieta" aparece para quem enviou sem dados de saúde (não há como saber o
  gatilho, igual a quem não respondeu); `next_step_clicked{passo:"questionario"}` também sai em "Completar o
  questionário" (inferência fraca, o mesmo valor serve para "Fazer").

**Ficha a partir das respostas (B).**
- "Pressão alta" sem resposta sobre o controle conta como "não sei". "Idoso" também vale com A-QUEDA e idade
  desconhecida (§6.3 manda o token; §8.3 exigia 65+); queda respondida abaixo de 65 (resposta oculta) não conta.
- Texto livre vazio: "Não adaptado pelo gerador: dor em outro lugar. Ajuste à mão." e "Lesão antiga, sem descrição.
  Se ainda limita, descreva em Limitações."
- Rodada com o mesmo id substitui a anterior, mantendo `overrides` e `conversei` (registros datados); respostas
  atuais ilegíveis vão para `anamnesePrev` em vez de sumir.
- Divisão: a preferida do aluno só vale se couber nos dias (senão, o mesmo aviso da que não cabe). Aviso de dias fora
  de 2–6 só quando o valor veio do aluno. "sem X" no resumo curto: até dois nomes e "e mais N".
- O jeito de trabalhar vale no gerador do personal para aluno mesmo sem questionário (reserva de dias, tempo, local,
  divisão e validade); o aluno para si e o modelo não usam. `sugerido` só nas fichas do personal para alunos. A
  caixa "Intensidade moderada" só aparece com questionário.
- Trava por respostas ilegíveis: só [Voltar] (não há alerta a cobrir). "Seguir mesmo assim" sem a caixa "Conversei"
  marcada mostra o erro em `role="alert"` e leva o foco à caixa (botão habilitado).
- `?enviada=1` continua com a barra da rodada 1 ("Revise se quiser e envie quando estiver pronta.", com o link como
  primeiro botão verde), não o texto da spec; ficha inativa: "Torne a ficha ativa para enviar o link.".
- Jeito de trabalhar: com 2 públicos marcados, o 3º não entra (aviso); "Divisão preferida" fica no formulário (fora do
  `compact`); "O que isso muda" lista só o que age na Entrega 1. No diálogo de liberação, "Quem liberou?" começa sem
  marca e "Liberou para…" em "Atividade sem restrição" (3 toques). O aviso de saúde na cópia de segurança aparece só
  para o personal.

**Página do aluno (C).**
- `contactReason` recebe os dias do pedido pendente como 4º parâmetro (o 3º já era `hasProgram`). Selo com 0 ou 1
  dia: "pedido hoje" / "1 dia".
- "Apagar também" tira só o que foi copiado: os trechos de limitação que o app pôs e peso/altura iguais à resposta
  (o texto do personal fica). Revogar e apagar também tiram as marcas de "feito" dos passos clínicos (derivado de
  saúde); na revogação, respostas ilegíveis saem inteiras. `marcarApagado` só grava depois que o perfil foi salvo.
- `marcarVisto` roda sempre que a aba Resumo mostra respostas (senão o selo "Respostas novas" nunca sairia entrando
  pela lista). `summary_viewed` também sai sem questionário (`tem_questionario: false`).
- Trava vermelha no bloco 3: no lugar de "Gerar ficha com estas respostas", o texto da trava, [Registrar liberação] e
  "Montar a ficha do zero". Com A-ALIMENTAR, o peso some também de "Respostas completas" e da impressão.
- "Apagar respostas do questionário" aparece mesmo com a chave desligada (direito do aluno). Aluno de exemplo: sem
  "Mandar pelo WhatsApp"; "Avisar" continua. Telefone segue opcional no modo WhatsApp (o diálogo oferece o seletor de
  contatos). A demonstração antiga também recebe jeito de trabalhar e respostas de exemplo, uma vez.

**Questionário no celular (D).**
- PostHog em memória e sem `warm` em `/questionario` sem perfil de personal, sem exigir `#d=` (a página limpa o
  fragmento antes dos efeitos e a recarga chega sem ele). Sem IP: `$ip: null` e `$geoip_disable: true` (HIPÓTESE,
  conferir na documentação do PostHog e ligar "Discard client IP data" no projeto). Exceções em `/questionario` e
  `/receber` só com o tipo e o código.
- O que vai para todas as telas mora em `questionario-base.ts`, sem catálogo. O fim do junto entra na rota por import
  estático (o `warm` do service worker só guarda o que o HTML cita; um pedaço sob demanda quebraria o modo avião).
- `salvarRascunho` devolve se gravou ("Salvo…" só com gravação feita). `deleteAccount` lê só o id cru das rodadas
  (`readAnamnese` devolveria "invalida" e perderia o id). O pedido fica na aba (`sessionStorage sr:v1:qpedido-aba`,
  só a identidade) para a recarga no meio não perdê-lo. `pulouPorAgora` guarda só ids.
- Montagem: o termo só é gravado com algum "Sim" no PAR-Q; a autorização do responsável só vale com o nome dele;
  `consent.at` = hora da montagem.
- Sem rede, Enviar é bloqueado e anunciado; "Copiar mensagem" conta como toque. "Deu certo?" usa o `Dialog` do app
  (Esc e X valem "tentar de novo"). No junto, "declaro" é obrigatório só para [Salvar e ver o resumo].
  `anamnese_part_done` também sai para "enviar". `tipo_desconhecido` usa o motivo `versao_nova`.

**Link e recepção (E).**
- `TRANSFER_VERSION` e a conferência de data ISO são cópias locais em `questionario-link.ts` (com teste de
  igualdade): os originais puxariam o motor para `/questionario`. `packetProblem` não confere o conteúdo de ficha e
  treinos (continua com `parsePacket`).
- Mesmo id com `answeredAt` mais antigo dá "mais antigas" (a regra literal trocaria a mais nova sem aviso). "Já
  registradas" é procurado em todos os alunos. Os botões que dizem "registrar" registram direto quando não há nada
  para conferir.
- Leitura tolerante do perfil: texto até 5.000 caracteres, PAR-Q pela metade com `null` (o "Salvar o que já tem" do
  junto) e id de alerta desconhecido descartado em `overrides`/`conversei` (a porta volta, lado seguro).
- `mesclarRestauracao`, quando fica a rodada do aparelho, leva também o texto de limitações (os tokens só fazem
  sentido com ele) e a autorização do aparelho se a cópia não tiver.
- Link que nem abre em `/receber`: "Este link veio cortado ou incompleto. Peça para o aluno mandar de novo."; tipo
  desconhecido: "Atualize…". Depois de registrar: `/alunos/{id}?aba=resumo&questionario=novo&recebido=1`.
- Pedido: prévia com o link encurtado (o envio e a cópia levam o inteiro); `anamnese_requested` uma vez por abertura
  do diálogo; com conta na nuvem, o diálogo avisa que o questionário por link ainda não está disponível.

## 2026-11-26 — Costura do questionário: pontas ligadas e o que ficou como estava

Caminho conferido de ponta a ponta no navegador (360 px, dois aparelhos): cadastro rápido → pedido pelo WhatsApp →
`/questionario` no aparelho do aluno → `/receber` → resumo → "Gerar ficha com estas respostas" → editor com
`?enviada=1` → "Enviar link no WhatsApp" → o passo `enviar_ficha` some.

- **`?recebido=1`** mostra "Pronto. Se quiser, apague a mensagem…" no topo do Resumo (some ao trocar de aba) e o
  `summary_viewed` sai com origem "receber". `questionario` e `recebido` saem da barra numa chamada só: duas
  `replaceState` com o mesmo `search` devolveriam o primeiro parâmetro.
- **Nuvem**: o pedido por link não é oferecido no menu, nos passos ("Mandar pelo WhatsApp", "Lembrar") nem no
  cadastro rápido (o `/receber` da nuvem não registra respostas).
- **Nome provisório "Personal"** (o `/testar` começa assim): o diálogo do pedido pede o nome junto com o WhatsApp,
  como as outras telas já tratam esse nome como "sem nome". Sem isso o aluno lia "Aqui é Personal" e "Autorizo
  Personal…".
- **`sugerido` não vai no link da ficha** (fica no aparelho do personal, para o padrão aprendido da Entrega 2). A
  mensagem do envio por link virou função pura (`fichaLinkMessage`), com teste de que leva `/abrir#d=` e não leva o
  texto da ficha.
- **"Veio de"** usa a pergunta curta do catálogo (`curtoDe`), a mesma do "Por quê" da triagem; o mapa próprio do
  gerador saiu.
- **`QUESTIONARIO_DESDE` = 2026-11-26**, a data desta publicação. Se o deploy sair em outro dia, trocar.
- **`NEXT_PUBLIC_QUESTIONARIO`** documentada no README e no `.env.example`.
- **Ficam como estão, com dono para decidir:** a página e o editor usam `!student.sample` para "aluno real", não
  `ehExemplo` (os alunos `demo-*` da demonstração continuam vendo o painel de envio da rodada 1); a IA, quando ligar,
  ignora `avoidIds` e `intensityCap` (usar o motor local sempre que existirem); o texto da barra de `?enviada=1`.
- **Pendências fora do código:** ligar "Discard client IP data" no PostHog; medir o JS da primeira carga de
  `/questionario` no build (meta: 30 KB gzip acima de `/abrir`); teste em aparelho real (Safari do iPhone, app
  instalado, TalkBack/VoiceOver, modo avião com o service worker); revisão clínica (entrada 20).

## 2026-11-26 — U7c: cor e celular nos arquivos da anamnese; lista PENDENTE vazia

Convertidos na costura, depois das trilhas: página do aluno (quadro "Limitação" em atenção com ícone âmbar e texto
`iron`; "N de M" sempre `iron`; título "Treinos recebidos nas últimas 4 semanas" no modo local; `RecordMark` no último
treino; validade com `validityTone`/`validityIcon`; abas em grade 3×2 abaixo de `sm`, sem arrastar; links dos painéis
com 44 px no toque), `/receber` (`RecordMark variant="icon"`), "Colar aqui" (16 px, borda `field`/`danger`, erro com
ícone), app no celular e envio por texto da ficha (erro com ícone), cadastro completo do aluno (`aria-invalid` e
`aria-describedby` nos campos com erro, borda e texto `danger` com ícone na autorização, "Ex.: " nos placeholders que
parecem dado), Conta (aviso do CREF com `TriangleAlert`; "1x" a "7x" numa linha, `columns={7}`), onboarding e dieta
(placeholders "Ex.: "), gerador (`bottom-nav-safe`). `color-usage.test.ts` fica sem PENDENTE e `grep bottom-20 src`
volta vazio. O "000000-G/UF" do CREF continua: é a máscara do formato, não um dado.

## 2026-11-26 — Integração do questionário (Entrega 1): build, medição e o que fica para o dono

`tsc` limpo, 60 arquivos de teste com 1.597 testes verdes (33 s; nenhum arquivo perto de 60 s) e `next build` sem
erro. Nenhuma correção de código foi necessária na integração. Conferido no build de produção (`next start`, 360 px):
links da ficha e de treinos gerados pelo código de antes da rodada 2 (commit `6d39f27`) abrem e registram; o caminho
cadastro rápido → pedido → `/questionario` → `/receber` → resumo → gerador → envio da ficha por link; modo avião com o
service worker; alerta vermelho no junto (aviso do SAMU na hora, trava no resumo e no gerador, sem "Seguir mesmo
assim", e a ficha só depois de registrar a liberação); retomar o link no mesmo navegador; `noindex` e `robots.txt`.

**JS de `/questionario` acima da meta.** Soma gzip dos scripts citados no HTML: `/abrir` 476 KB, `/questionario`
529 KB, ou seja, 53 KB a mais, contra a meta de 30 KB (que era ESTIMATIVA). Na primeira abertura do link num aparelho
limpo vão 617 KB (`/abrir`: 565 KB). No "4G lento" do DevTools (1,6 Mbit/s e 150 ms), o botão "Começar" aparece em
cerca de 3,5 s, o mesmo tempo de `/abrir`. O aparelho do aluno não aquece o service worker (nenhum cache gravado).

O excesso vem de três partes:
- o catálogo (20 KB) e o formulário (11 KB), que a spec já aceitava;
- o fim do junto em import estático (cerca de 32 KB): resumo, diálogos de liberação, termo e apagar, triagem,
  recepção e "Conferir antes de salvar".

**Mantido, por enquanto.** O fim do junto sem rede está na lista "nunca cortar", e o `warm` só guarda o que o HTML
cita. Se a medição em aparelho real mostrar prejuízo, o caminho é a Entrega 2:
- carregar sob demanda o fim do junto no modo link;
- fazer o `warm` também buscar esses pedaços.

**Para o dono decidir (sem mudança agora):**
- **A cópia de segurança não leva as marcas `sr:v1:qapagado:*`.** Restaurar uma cópia feita antes de "Apagar
  respostas" traz as respostas de volta, porque o aparelho não tem rodada mais nova para manter. A cópia é arquivo do
  próprio personal e restaurar é um ato explícito, mas a revogação do aluno (§11.3) fica dependendo disso. A correção
  possível: levar as marcas na cópia e, ao restaurar, não trazer rodada marcada como apagada.
- **Com alerta vermelho aberto, o passo "Gerar ficha com estas respostas" continua na lista de próximos passos**, com
  [Gerar]. O botão leva ao gerador, que abre a trava; não há caminho que gere sem a liberação. Mesmo assim, pode valer
  esconder o passo enquanto houver trava, como o bloco 3 já faz.

## 2026-11-27 — Correção da revisão da rodada 2 (questionário): o que mudou e por quê

Os 26 achados da revisão (fluxos, segurança clínica, LGPD, 360 px, links) foram conferidos no código antes de mexer;
nenhum era falso positivo. O que muda em relação à spec ou às decisões anteriores:

**Cadastro e conferência**
- **Limitação que só entra num cadastro vazio é preenchida sem perguntar** (`limitacoesPedemConferencia`). A linha
  "Limitações" de "Conferir antes de salvar" só aparece quando sai um token do app, quando o texto passaria do teto ou
  quando entra token num cadastro que já tem limitações. Em `applyAnamnese`, "Manter como está" com o cadastro vazio
  não vale: antes, o cadastro rápido via "Entra: joelho", o personal tocava "Manter" e a ficha saía com agachamento sem
  aviso.
- **"Completar o questionário" continua a rodada do junto salva pela metade** (`rascunhoDaIncompleta`): sem rascunho no
  aparelho, a boas-vindas oferece "Continuar de onde parei" com as respostas dela, na primeira parte incompleta. A
  rodada incompleta do junto é sempre completada com o mesmo id (`idDaRodadaIncompleta`), também por "Começar de
  novo": `applyAnamnese` a substitui e ela nunca vira `anamnesePrev`.

**Triagem**
- **Saúde ou Dores puladas no junto contam como dado que falta.** Reaproveita `A-PARQ-INCOMPLETO` (laranja, porta, sem
  pedir liberação médica) para não mexer na união `AlertId`. O título passa a ser "Triagem de saúde incompleta", e a
  ação, "Completar a saúde com {aluno}". O PAR-Q sozinho continua "PAR-Q incompleto". Antes, o resumo dizia "Nenhum
  sinal de alerta" e o gerador abria livre.
- **"Seguir mesmo assim" e "Conversei" só cobrem as respostas que já tinham chegado**, como a liberação (§6.4): um
  reenvio no mesmo id, ou o junto completado, reabre os alertas. O registro impresso continua com o histórico.
- **A-MENOR usa a mesma leitura cautelosa da idade do questionário** (`precisaResponsavel`, com a idade de hoje): a
  frase da lei SP vale para quem pode ter menos de 15.
- **Sem saúde num menor, o texto não diz que o aluno não autorizou**: "faltou a autorização de {aluno} ou do
  responsável". Vale para A-SEM-TRIAGEM e para o registro impresso, que vai para o CONFEF.
- No `/receber`, a autorização de um menor nomeia o responsável. A recepção recusa saúde de menor sem
  `consent.responsavel` (`menor_sem_responsavel`): o app sempre manda, então só um pacote mexido à mão cai aqui.

**Privacidade e IA**
- **Com questionário, a base da ficha sai sempre do motor do app, mesmo com a IA ligada** (`motivoDoMotorLocal`). O
  mesmo vale com os termos do app nas limitações, com o teto moderado ou com "não quero fazer". Resolve a pendência da
  integração ("a IA ignora `avoidIds` e `intensityCap`"). Também cumpre a regra do tech lead ("nada do questionário vai
  para /api/ai") e o texto da autorização ("as respostas não passam pelo servidor do Shape Real"). Na dieta, o peso
  igual ao respondido no questionário não vai para /api/ai/diet (`pesoParaIA`).
- **Restaurar uma cópia de antes não desfaz a revogação nem o "Apagar respostas".** O perfil ganha as datas
  `saudeRevogadaEm` e `respostasApagadasEm` (só datas, gravadas por `revogarSaude` e `apagarRespostas`). A cópia passa
  a levar as marcas `sr:v1:qapagado:*` (`apagadas`), restauradas sem trocar uma mais nova. Em `mesclarRestauracao`,
  quando a marca do aparelho é mais nova que a da cópia, ou a rodada da cópia tem `qapagado` gravado aqui depois dela:
  - da cópia não voltam as rodadas nem as liberações de antes do ato;
  - peso, altura e limitações ficam como no aparelho;
  - com a revogação, a autorização também fica como no aparelho.

  Muda a regra "liberações unidas por id" da spec (§9.2) e resolve a pendência das marcas `qapagado` da integração.
  Aluno inexistente no aparelho continua recebendo a cópia como veio.
- **A revogação pela tela não trava mais**: desmarcar a autorização com saúde do questionário vai direto para a
  confirmação, sem pedir "Marque a autorização…" (`faltaAutorizacao`). Perfil com saúde digitada e sem questionário
  continua como antes (pede para esvaziar os campos): o texto da confirmação fala do questionário. Fica para o dono.
- **"Apagar respostas" e a revogação apagam também o rascunho do junto** (`esquecerQuestionarioDoAluno`), e o card
  "Questionário pela metade" some na hora.
- **Junto com menor sem a caixa do responsável**: o botão vira "Salvar sem dados de saúde", com a linha dizendo o que
  não é salvo (`rotuloDoSalvarJunto`), como no link.

**Pedido pelo WhatsApp**
- **Reenvio e "Lembrar" mantêm o mesmo id, mas refazem o pacote** (`pedidoParaEnviar`), com o personal de agora e um
  `sentAt` novo. A spec §5.3 dizia "mesmo id e mesmo packed"; o que mantém o rascunho e o "Você já enviou" do aluno é
  só o id. Com o pacote antigo, um WhatsApp trocado em Conta mandava as respostas para o número velho, e o lembrete de
  um pedido de mais de 60 dias abria em "Este pedido é de DD/MM". A frase da spec §5.3 fica "mesmo id".

**Histórico, foco e 360 px**
- **`limparEndereco` (share-link.ts) troca o endereço sem perder o estado do roteador.** Com o roteador já ativo, a
  chamada vai pelo `replaceState` dele, que copia o estado e sincroniza o endereço. No efeito da primeira carga, o
  estado atual vai junto à mão. Antes, o `replaceState(null)` apagava `__NA`, e o primeiro voltar do Android recarregava
  a página do aluno, com o foco no `<body>`. Usado em /questionario, /receber, /abrir, gerador (`?auto=1`), editor da
  ficha e página do aluno.
- **Fim do questionário recolhe as entradas das partes**: cada entrada guarda `qDepth`, e o fim faz
  `history.go(-qDepth)`. No junto com rede, o resumo entra com `router.replace` no lugar da página. Pelo link, o próximo
  voltar sai da página. Outras mudanças de navegação:
  - `history.scrollRestoration = "manual"` enquanto o questionário está aberto: o voltar leva ao topo da parte;
  - /receber registra com `router.replace`: o link já consumido sai do histórico.
- **/receber e /abrir escutam `hashchange`** (outro link na mesma aba), como /questionario. Kind desconhecido ou
  `v` acima de `TRANSFER_VERSION` mostra "Atualize" em /abrir, /receber e "Colar aqui" (`ehLinkDeVersaoNova`, com o
  texto copiado de `PROBLEMA_TEXTO` e teste que compara os dois).
- **Recuo da rolagem medido**: o bloco "Sem internet" saiu da barra fixa de "Conferir e enviar" e foi para o conteúdo,
  como aviso. O recuo de baixo acompanha a altura da barra (`useStickyBarScrollPadding`) no questionário e no
  onboarding.
- Ajustes de 360 px e foco:
  - botões de /receber com nome no rótulo crescem com o texto;
  - o diálogo da trava/porta fica montado e devolve o foco ao botão (aberto por `?auto=1`, o foco vai para o título);
  - "Salvar e continuar" do pedido leva o foco para a etapa da mensagem.

Testes novos (arquivos novos): `anamnese-ficha.conferir`, `questionario-completar`, `questionario-receber.menor`,
`triagem.revisao`, `export.restauracao`, `questionario-link.revisao`, `student-form-state.revogar`,
`anamnese-perfil.ia`, `questionario-apagar`. Ajustados: o vizinho negativo de A-MENOR (19 anos), o texto de
A-SEM-TRIAGEM do menor e a integração catálogo × esquema (ano de menor leva o responsável).

## 2026-11-27 — Fechamento do QA da rodada 2 (questionário)

- **Passo "Gerar" com vermelho aberto (A1).** O passo não promete mais "Gerar" quando o gerador vai travar: vira "Montar a ficha de {aluno}", com a linha "Gerar com estas respostas libera depois de registrar a liberação" e o botão "Montar do zero" (o mesmo que a trava oferece). Com laranja o passo continua "Gerar", porque a porta fica dentro do gerador. Motivo: um botão que promete uma ação bloqueada ensina o personal a desconfiar do resumo.
- **Faixa do editor depois de "Seguir mesmo assim" (A2).** A faixa "avaliação médica pendente" continua acesa até a liberação ser registrada. O override libera o gerador, mas não é liberação (spec §6.1). O passo `liberacao` some com o override, como já estava na spec §7. A faixa é o lembrete que fica.
- **Rótulo de limitação pelo que foi escrito (A3).** A regra "idade ou artrose" passa a nomear só o que apareceu no texto ("idade", "artrose", "osteoporose", "prótese", juntos com "e"). Motivo: a spec §6.2 proíbe escrever uma condição que o aluno não marcou. O aluno de 76 anos aparecia com "idade ou artrose".
- **Fontes no aquecimento do service worker (D2).** `warm()` lê o CSS e guarda os `.woff2` latin e latin-ext. O cache sobe para v5. Sem isso, a primeira sessão sem rede abria com a fonte reserva, mais larga, e cortava o título do cabeçalho do junto (D1). O cabeçalho agora quebra a linha em vez de sobrepor.

## 2026-11-27 — Rodada M, fase M-A: JS fora do caminho crítico e service worker

Itens RM-01 a RM-05 da spec da Rodada M. Nenhuma tela mudou. Números MEDIDOS no build local (Android médio emulado,
pares intercalados contra o HEAD 11de1ab, kit `M/m-verif`), salvo indicação.

- **VERSION do service worker continua "v5" (RM-01).** O formato dos caches não mudou. A entrada nova
  `/hoje?aquecimento` em sr-pages (a marca do último aquecimento completo) não exige trocar a versão. Trocar faria todos
  os aparelhos baixarem as 14 telas de novo. Efeito visível: depois de um aquecimento completo, sr-pages tem 15 entradas
  (14 telas + a marca). Quem conta "14 telas" conta os caminhos do CORE, não o total de entradas.
- **Aquecimento depois da conversão (RM-01).** O SW continua registrado no load. O "warm" sai no primeiro gatilho entre:
  primeira navegação interna terminada + ocioso (no máximo 3 s) + 3 s; 20 s depois do load sem navegação; página oculta.
  Nunca sem rede, com economia de dados ou em 2g/slow-2g, e a regra do questionário sem perfil continua. A situação é
  avaliada no momento do gatilho, não no load. Motivo: no load, o aquecimento disputava a banda com "Salvar no meu
  celular". Toque até "Começar treino" clicável: 2,30 s na base contra 1,14 s (rodadas 1,08–1,40); sem SW, 0,92 s.
  A cobertura continua: as 14 telas guardadas 9,3–9,8 s depois do toque. Quem fecha o app antes de 20 s fica coberto pelo
  gatilho da página oculta e pelo "guardar-esta", e, se o sistema encerrar o SW no meio do aquecimento, pela próxima
  abertura (ver "Trava de 6 h" abaixo).
- **A regra do questionário sem perfil vale também para a página do load (revisão).** O gatilho (a) dispara depois de
  uma navegação interna, então a página do gatilho já pode ser outra: o aluno do link que tocava "Saiba mais" no
  rodapé do questionário ia para /privacidade, e o warm saía (MEDIDO: 14 de 14 telas e 52 arquivos no plano de dados de
  quem só abriu o questionário; na base, 0). Agora o `PwaRegister` guarda a página do load, e o bloqueio vale se ela ou
  a do gatilho for o questionário sem perfil. Os perfis continuam lidos no gatilho: quem criou um perfil depois aquece.
  Conferido no navegador: 0 de 14 telas, `sr:sw-warm` vazio, só a cópia do próprio questionário (guardar-esta).
- **Trava de 6 h só com a marca do aquecimento completo (revisão).** O `sr:sw-warm` é gravado quando o pedido sai, não
  quando o aquecimento termina. Com a página oculta logo depois de "Salvar no meu celular" e o SW encerrado 1,2 s depois
  (o iOS faz isso em segundo plano), ficavam 2 de 14 telas por 6 h, e /sessao, /treinos e /historico mostravam "Esta
  tela ainda não foi aberta" sem sinal. Agora o app confere `/hoje?aquecimento` (`caches.match`) no gatilho: sem a
  marca, o pedido recente não trava. Sem Cache API legível, vale a trava de sempre. Para não somar aquecimentos, o SW
  atende um de cada vez: um pedido que chega no meio espera o que está correndo. Custo aceito: se uma tela do CORE falhar
  sempre, cada carregamento pede um aquecimento (só os HTML, ~46 KB; os arquivos já guardados não são baixados de novo).
  Conferido no navegador: na abertura seguinte, 14 de 14 telas, a marca e 52 arquivos.
- **O aquecimento não baixa o polyfill noModule** (38,7 KB a menos; 0 KB medido) e baixa 3 arquivos de cada vez, com
  prioridade baixa. Primeiro acesso por /abrir em 30 s: 1059 → 962 KB, as duas contando a fonte latin-ext do CSS
  (os 120 KB do PostHog só mudaram de lugar).
- **O aquecimento lê as fontes de todo CSS, mesmo já guardado (integração).** O "guardar-esta" guarda o CSS da tela sem
  as fontes, de propósito (o aluno do questionário não baixa o app inteiro). Depois dele, o aquecimento achava o CSS no
  cache e pulava a leitura das fontes: a latin-ext ficava de fora (MEDIDO: sr-assets só com a latin, a que a página
  usou; na base, as duas), e a primeira sessão sem rede voltava à fonte reserva fora do latin (o D2 da rodada 2). Agora
  o warm lê as fontes de todo CSS, guardado ou não; fonte já guardada não é baixada de novo.
- **Trim por uso, não por ordem de inserção (revisão; o defeito já existia).** O cache de arquivos apagava os mais
  antigos ao passar de 320. Arquivo que não muda entre deploys nunca é regravado, e o VERSION não muda mais a cada
  deploy, então em ~20 deploys (ESTIMADO) o CSS e os chunks do /hoje guardado seriam apagados e a tela abriria sem sinal
  e sem botões (MEDIDO na simulação da revisão: 12 de 21 arquivos do /hoje apagados, 0 botões hidratados). Agora só sai,
  do mais antigo para o mais novo, o arquivo de /_next/static que nenhum HTML de sr-pages cita, nem como fonte de um CSS
  citado (chunks de deploys antigos, o polyfill noModule, `import()` que nenhuma tela guardada pede). Ícones ficam. Se
  tudo estiver em uso, o cache passa do teto: melhor que uma tela guardada quebrada. Na mesma simulação: 320 arquivos,
  nenhum em uso apagado (só falta o polyfill noModule, que nunca é guardado) e /hoje abre sem sinal com "Começar treino"
  e 22 botões hidratados.
- **Reaquecimento de 6 h compara com a marca do último aquecimento completo**, e não com a cópia de /hoje. Motivo:
  /hoje é rede primeiro e vive aberta, então a cópia dela já teria o deploy novo e esconderia as outras 13 telas
  desatualizadas. Sem deploy, só /hoje sai do SW (conferido pelo proxy: 1 pedido, nenhum arquivo); com a marca
  diferente, as 14 telas.
- **HTML guardado em 400 ms (RM-02).** Com cópia guardada, a rede tem 400 ms (antes 2,5 s) para entregar o HTML inteiro.
  A resposta atrasada continua atualizando a cópia, agora com o SW mantido vivo até gravar. Risco aceito: em rede lenta,
  o HTML de um deploy atrás aparece mais vezes. O RM-26 resolve. Abrir /hoje com sinal fraco: 2,93 → 0,79 s até
  "Começar treino".
- **Os limites de 400 ms e 1,5 s contam até o fim do corpo (revisão).** Antes valiam até o cabeçalho: com perda depois do
  primeiro pacote (o cabeçalho chega e o corpo fica preso), o SW entregava a resposta travada e a cópia nunca era usada.
  Agora o HTML e o RSC só ganham da cópia com o corpo inteiro (o RSC tem ~10 KB; a resposta devolvida é a original, já
  lida pelo clone, com `url` e `redirected`). Custo: o HTML e o RSC de rede deixam de chegar aos pedaços nesses 400 ms e
  1,5 s. As 14 telas do CORE são estáticas. MEDIDO (proxy da revisão, corpo preso 10 s, 2 pares intercalados): /hoje até
  "Começar treino" 0,72–0,79 s (base 10,4–10,5 s); "Começar treino" até "Série 1 feita" 2,26–2,32 s (base 10,2 s); menu
  Treinos 2,15–2,22 s (base 10,1 s). No modelo do kit (resposta inteira presa), os mesmos números de antes.
- **Limite de 1,5 s no RSC da navegação (RM-02).** Só quando há cópia daquele caminho em sr-pages e a página que pede está
  em outro caminho (ver abaixo), e conta até o fim do corpo. Estourou: o SW devolve erro de rede e o Next 16.4.6 cai na navegação completa, servida da cópia. Sem cópia,
  rede sem limite. Depende de `experimental.useOffline` desligado: com ele ligado, o Next esperaria a conexão em vez de
  recarregar. Sinal fraco: "Começar treino" até "Série 1 feita" 7,7 → 2,4 s; menu Treinos 5,4 → 2,2 s. Com rede normal,
  nenhuma navegação interna virou recarga (17 toques, também durante o aquecimento) e o console não mostrou "Failed to
  fetch RSC payload". Risco (a) da spec conferido: sair do treino no meio com sinal fraco recarrega /hoje pela cópia
  (2,3 s) e "Continuar treino" volta com a série 1 marcada (o rascunho fica no localStorage).
- **RSC da mesma tela sem limite (revisão).** Uma troca só de busca (`router.replace` na sessão, `?aba=`) virava recarga
  com o RSC acima de 1,5 s. Na sessão, "Continuar aquele treino" (rascunho de mais de 6 h) troca a URL; a recarga
  perguntava de novo, em laço, e o rascunho de ontem nunca reabria em rede lenta (MEDIDO: 3 de 3 toques recarregavam;
  na base, abria na hora). Agora o SW lê a página que pediu (`event.clientId` → `clients.get`) e, no mesmo caminho,
  deixa a rede sem limite, como a base. Conferido: rede lenta (2 s por resposta), abre sem recarga e sem a pergunta, na
  base e em M-A. **Fica para a costura de M-B:** sem sinal, o mesmo toque ainda entra em laço, na base e em M-A (o RSC
  falha, o Next recarrega, a tela pergunta de novo). A correção é na tela (`resumeSaved` em `sessao/page.tsx`:
  `history.replaceState` no lugar de `router.replace`, ou marcar o rascunho como retomado), fora dos arquivos de M-A e
  numa tela que a rodada 3 muda.
- **Desvio da spec: o prefetch do roteador não passa pelo SW (integração).** A spec fala em "um GET … com RSC", e a trilha
  aplicava o limite também ao prefetch. Medido com sinal fraco: cada prefetch abortado em 1,5 s liberava a vez para os
  prefetches das telas sem cópia, que disputavam a banda com o toque. O personal tocando num aluno nunca aberto passou de
  11,8 s para mais de 20 s (coach-liefi), e de 5,6 para 13,6 s depois do toque no modelo do proxy. Além disso, o prefetch
  das telas guardadas nunca terminava, então toda navegação custava limite + recarga, mesmo depois de minutos na tela.
  Agora o prefetch (cabeçalho `Next-Router-Prefetch`) segue direto para a rede, como antes. O aluno nunca aberto voltou
  a 11,9–12,0 s; do goto até o aluno aberto, 10,5 s nos dois (o limite é a banda). E, depois de 30 s numa tela com o menu, o
  toque seguinte abre em ~60 ms pelo prefetch pronto, contra 2,2 s + recarga com o limite no prefetch. A navegação cria o
  próprio pedido RSC mesmo com o prefetch pendente, e esse pedido continua com o limite. Os tempos do sinal fraco acima
  já são com este ajuste.
- **"guardar-esta" (RM-04).** No carregamento que não passou pelo SW, em qualquer rota, o app pede ao SW que guarde a tela
  (só o caminho, sem busca nem #) e os arquivos /_next/static e .woff2 que ela já baixou (do cache HTTP). Não segue a
  regra do questionário sem perfil (custa só o HTML) e não lê as fontes do CSS. Resposta com redirecionamento nunca é
  guardada. Medido: o aluno que abriu o questionário uma vez reabre sem sinal com "Continuar de onde parei" (sr-pages 1,
  sr-assets 21, sem aquecimento).
- **PostHog depois do load + 3 s + ocioso (RM-03).** O SDK sai do primeiro carregamento: −119,5 KB por rota (medida do
  tech lead sobre o c6bd5e6; com o RM-05, −181,3 a −182,4 KB aqui). Os eventos de quem fecha a aba antes disso se
  perdem: a fila fica só em memória, com teto de 200 chamadas e 20 erros não tratados. Isso inclui as recargas do RM-02: com sinal fraco, uma navegação interna pode virar
  recarga, e a página que vive menos que load + 3 s + ocioso perde a $pageview e o que esperava na fila (MEDIDO pela
  revisão, recarga 1,5 s depois do load em /abrir e /questionario: 1 $pageview em M-A, 2 na base; eventos de produto
  iguais no roteiro do questionário). Não guardamos a fila no aparelho para reenviar no próximo carregamento: seria um
  armazenamento novo de dados de medição (proibido para o aluno do link, que é justamente quem abre por link com sinal
  fraco), com risco de evento duplicado na volta do bfcache, e mais código em toda rota, com o peso já 2 a 3 KB acima
  da medida do tech lead. Efeito esperado (ESTIMADO): funis com menos registros nas sessões de sinal fraco. Não há
  economia de dados (os ~120 KB vêm depois do load).
- **Nova tentativa do SDK também com a rede ligada (revisão).** Antes só no evento `online`, que só dispara na passagem
  de sem rede para com rede: um import que falhasse com a rede ligada (sinal instável; chunk antigo com 404 depois de um
  deploy, com o HTML velho vindo do SW em 400 ms) deixava a medição desligada até recarregar, e a fila enchia. Agora
  `nova-tentativa.ts` tenta de novo no `online`, quando a página volta a ficar visível e depois de 15 s, 60 s e 5 min
  (depois disso, só pelos eventos). O mesmo vale para o módulo da nuvem em app-context.tsx. MEDIDO (os 2 chunks com 503
  nas 2 primeiras tentativas, rede ligada): novo pedido em 18,4 s (load + 15 s) e eventos a partir de 18,5 s; antes,
  nenhum pedido em 45 s.
- **Erros não tratados entre o init e a captura automática do SDK (revisão).** A captura automática do posthog-js chega
  num arquivo à parte (/ingest/static/exception-autocapture.js), pedido ~3,1 s depois do load, e só então embrulha o
  `window.onerror`. Entre o init e ela, e para sempre se ela não vier (sinal fraco), nada capturava. Agora os ouvintes
  de instrumentation-client.ts ficam depois do init e mandam direto para o SDK (`captureException`, `handled: false`)
  até `window.__PosthogExtensions__.errorWrappingFunctions` existir; daí saem, para não mandar duas vezes. MEDIDO: erro
  6,0 s depois do load (extensão abortada) sai, com o horário dele; antes, não saía. A ausência de duplicata com a
  extensão ligada é coberta por teste (ESTIMADO no navegador: a regra do kit aborta /ingest, inclusive a extensão).
  Medido: o SDK é pedido 3,0 s depois do load e o primeiro pedido a /ingest sai 3,05–3,08 s depois (na base, antes do
  load); nenhuma chave `ph_` em /questionario#d=.
- **A $pageview da abertura é nossa (RM-03).** Ela sai com a URL e o horário de quando a página abriu (sem `?k=` e sem
  `#`). A do SDK é descartada uma vez por uma trava no `capture` público, porque a trava interna do SDK tem o nome
  encurtado no pacote publicado (um teste lê o pacote e falha se a forma mudar). Página que muda dentro da fila ganha uma
  $pageview com o horário da primeira chamada dela; página visitada antes do SDK sem nenhuma chamada fica sem $pageview.
  `title`, `$prev_pageview_*` e `$initial_current_url` são os da hora do envio, aproximados.
- **Exceções que esperaram na fila saem com o horário da ação (revisão).** O `captureException` não aceita horário, mas
  chama o `capture` da própria instância na mesma hora: só durante a chamada, o `capture` acrescenta `timestamp` ao
  `$exception` e volta a ser o de antes (um teste lê o pacote publicado e falha se a forma mudar). MEDIDO: erro de
  /receber 0,40 s depois do load sai com horário de 0,401 s (antes, 3,12 s). A página (`$current_url`/`$pathname`) é a
  da ação. Erro de /questionario ou /receber enviado depois de a pessoa sair da tela sai
  só com o tipo e o código, sem a pilha, porque o `before_send` olha a página atual. As regras (telas de respostas,
  código e tipo) vêm de `questionario-base.ts`, as mesmas de `limparEventoPosthog`.
- **O teto de 200 vale só para os eventos (revisão).** `identify`, `resetIdentity` e `setContext` têm teto próprio de 50:
  com a fila cheia de eventos (sessão longa sem rede), um `register` perdido deixava o contexto velho em todos os
  eventos seguintes, e um `reset` perdido ligava os eventos depois de "Sair" à conta anterior. No uso normal são poucos
  (login, saída, mudança de modo).
- **Nenhuma propriedade nova na medição.** O horário e a página vão em campos que o SDK já manda (`timestamp`,
  `$current_url`, `$pathname`, `$referrer`). O init do PostHog é o mesmo de antes, linha por linha.
- **supabase-js só com a nuvem configurada (RM-05).** −65 KB por rota (tech lead); neste deploy o módulo nunca é pedido. Com a nuvem
  ligada e o import falhando (sem rede, arquivo fora do aparelho), o app abre com o perfil guardado (`cachedSelf`) e um
  repositório que responde "Sem conexão…" a toda leitura e gravação, nunca com o armazenamento local; a entrada tenta de
  novo no `online`. Sair da conta sem o módulo vale só neste aparelho. Telas com `.catch(() => [])` mostram lista vazia
  nesse caso: quando a nuvem for ligada, o módulo tem que entrar na pré-carga (RM-12).
- **Peso: −181,3 a −182,4 KB por rota, não −184 (desvio pequeno).** As duas bibliotecas saíram inteiras (nenhuma rota de
  link nem /entrar carrega posthog-js ou @supabase antes do load). Os 2,1 a 3,2 KB de diferença para a medição do tech
  lead (−184,5) são, por conta (ESTIMADO), o código novo que entra em toda rota: gatilhos e "guardar-esta" (RM-01/RM-04),
  a fila com a $pageview da abertura (RM-03) e, depois da revisão, a nova tentativa do SDK e os ouvintes de erro até a
  captura do SDK (+0,6 KB sobre a integração). Rotas: / 220,3; /entrar 260,6; /abrir 259,2; /questionario 316,9;
  /receber 296,5 KB.
- **Kit: a conferência de privacidade da medição não via eventos (revisão).** Com o user agent padrão (HeadlessChrome) e
  `navigator.webdriver`, o posthog-js 1.453.2 descarta todo evento como robô: os "72 pedidos a /ingest sem dado
  sensível" eram só /flags, a config e a extensão, e a frase da integração "com /ingest abortado o SDK não manda evento"
  estava errada. `posthog-check.js`, `posthog-corpo.js` e `e2e/questionario.js` agora usam user agent de Android e
  `webdriver` falso. Com eventos de verdade, nenhum vazamento (ver "Medição final" no fim desta entrada).
- **Medição local, não na Vercel.** Local, o servidor responde na hora, e a conversão no /abrir da base já fica em 2,30 s
  (Vercel 4,70 s). A meta de 2,2 s passa com folga mesmo contra a referência local (controle sem SW + 0,35 s ≈ 1,2 a
  1,3 s: 1,14 s). Android médio + SW, /hoje até "Começar treino": 1,35 → 1,18 s (meta 1,3 s).
- **Medição final (corretor, sobre o código desta entrada; build local, base 11de1ab em pares intercalados; tudo
  MEDIDO).** Onde diferem, estes números substituem os da integração citados acima.
  - Peso (KB gzip, base → M-A): / 401,6 → 220,3; /entrar 441,9 → 260,6; /abrir 440,5 → 259,2; /questionario 499,3 →
    316,9; /receber 478,0 → 296,5; /testar 396,3 → 214,9; /hoje 498,6 → 317,3; /sessao 504,9 → 323,6; /alunos 497,5 →
    316,2. Nenhuma rota de link nem /entrar pede posthog-js ou @supabase antes do load.
  - LCP (faixa de 2 rodadas): /abrir#d= 3,70–3,81 → 2,37–2,40 s; /questionario#d= 3,92–4,00 → 2,73–2,74;
    /receber#d= 3,88–3,92 → 2,59–2,60; /entrar 3,31–3,34 → 2,16–2,22; / 0,84–0,87 → 0,82–0,88. Pronto: /abrir 2,42–2,47;
    /questionario 2,81–2,89; /receber 2,72–2,79 (meta 2,8, perto do limite).
  - Conversão em /abrir com SW: 2,25–2,40 → 1,08–1,40 s (mediana 1,14; 4 rodadas, porque as 2 primeiras variaram mais
    de 10% entre si). Cobertura: 14 telas do CORE e a marca, 9,3–9,8 s depois do toque. noModule no aquecimento: 38,7 →
    0 KB. Primeiro acesso por /abrir em 30 s: 1059 → 964 KB.
  - Sinal fraco (m01-m04): "Começar treino" até "Série 1 feita" 7,57–7,74 → 2,22–2,29 s (aluno-liefi 8,18–8,22 →
    2,51–2,64); menu Treinos 5,31–5,34 → 2,13–2,20 s (aluno-liefi 8,98–9,07 → 2,29–2,31); /hoje até "Começar treino"
    2,82–2,98 → 0,69–0,73 s (HTML em 403–404 ms). Android médio + SW: 1,32–1,36 → 1,15–1,21 s. Personal: aluno nunca
    aberto 11,8 → 11,5 s; Carla, aberta antes, 11,3 → 2,5 s.
  - Sem sinal: questionário reabre depois de uma abertura (sr-pages 1, sr-assets 21); fluxos 13/13. O caso B do offline2
    (`/treinos/[id]` sem sinal) falha na base e aqui: é o RM-13, de M-B.
  - Medição de uso: uma $pageview por abertura; /hoje → /entrar dá duas, na ordem; nenhuma URL com `#` ou `k=`; nenhum
    erro. Erro 6,0 s depois do load (extensão abortada) sai com o horário dele; erro da fila sai com o horário da ação
    (0,40 s); erro de /receber enviado depois de sair da tela vai só com o tipo. Import com 503 e a rede ligada: novo
    pedido em 18,4 s.
  - Roteiros dos achados da revisão: "Saiba mais" no questionário sem perfil: 0 de 14 telas (base 0; antes da correção,
    14); corpo preso 10 s: /hoje 0,69–0,72 s, sessão 2,24–2,35 s, menu Treinos 2,16–2,20 s (base 10,1–10,5 s); SW
    encerrado no meio do aquecimento: a abertura seguinte guarda as 14 telas e a marca; trim com 320 arquivos: os 21
    do /hoje ficam, e /hoje abre sem sinal com 22 botões; rascunho de mais de 6 h em rede lenta: abre sem recarga, na
    base e aqui (sem sinal, o laço continua nos dois).
  - Roteiros de navegador (medição abortada): beta 9/9, tester 10/10, tester2 7/7, tester3 7/7, pwa 4/4, questionario
    27/27, com 132 eventos reais no questionário. Numa das duas execuções completas, 1 de 262 envios bateu na lista de
    dados sensíveis com "2010", no caso 4, que não usa esse ano (só o caso 3 usa); a busca do roteiro não exige palavra
    inteira e também bate em trechos de identificadores e horários (ESTIMADO). Na execução seguinte, que imprime o
    trecho de cada acerto: 0 de 264.

## 2026-11-27 — Rodada 3 (spec de 26/11 + estudo externo 2)

Fontes: a spec da rodada 3 (handoff externo de 26/11, itens R3-1 a R3-9) e o adendo do estudo externo 2, que muda
R3-1 a R3-9, cria R3-10 a R3-20 e vale onde os dois divergem. Triagem item a item (396 itens, com `arquivo:linha` do
11de1ab e testes descartáveis): `triagem.md`. A rodada trabalha por cima da M-A (50b5d58) e não desfaz nada dela.

**Feito (já no código; só preservar ou retestar).** Estados da série, envio honesto, metas × cardápio, "antes e agora"
na Evolução, cores semânticas e apagar dados locais (rodada 1); volume do QA-03 (1.230 kg); busca e fila no painel;
questionário (rodada 2); fotos fora da cópia, já avisado; link futuro, cortado ou adulterado (QA-04) e dois links na
mesma aba (QA-05), só reteste no e2e; "1 garrafa de 500 ml de água" já dá 500 g; o descarte do IP no PostHog está
ligado desde 21/11 (a frase da política fica; reconferir no painel antes de publicar). A triagem conta 86 itens nessa
classe.

**Agora (R3-1 a R3-20).** Prioridade, trilha e o essencial:
- R3-1 (P0, L): identidade nos links (`fichaLinkMatch`), "Ver como aluno" + link sem misturar perfis nem apagar o
  contato do personal, perfis de entrada (`perfisDeEntrada`) para "Perfis neste aparelho", restaurar a cópia de um
  aluno no aparelho do personal sem regravar o perfil dele, cancelar sem escrita, /receber sem escolha pelo nome.
- R3-2 (P1, era P0, H): `/api/versao` com `{ sha, at, protocolo, copia }` sem cache, rodapé de versão na Conta,
  checklist de release com cliente antigo e rollback. Motivo da queda: não mistura dado de pessoas.
- R3-3 (P1, L): "para enviar", "preparado sem confirmação" e "Já enviei" (declaração da pessoa); cópia que falha
  avisa; `markSessionsPrepared` diz se gravou; "Enviar 20 de 23 treinos".
- R3-4 (P1, S) + R3-10 (P1, S): minutos ativos; `plannedSets` gravado antes do filtro de `finish`; "{feitas} de
  {planejadas}"; "Continuar aquele treino" sem laço sem sinal.
- R3-5 (P1, N): leitura de alimentos (o Fato da spec "300 ml de suco → 500 g" não reproduz; o caso que falha é "1 copo
  de suco de 300 ml"); total parcial nunca vira conselho; ambiguidade vira "confira"; ml→g visível. A unidade original
  NÃO é gravada agora (depois da confirmação, os gramas são a verdade).
- R3-6 A (P1, L): restaurar com foto em memória (`comFotoDoArmazenamento`), validação antes da 1ª escrita, versão
  futura recusada, plano de restauração que não desfaz edição mais nova (P2) e roteiro em dois contextos (P2).
  R3-6 B (P1, S): volume com uma convenção só (`volumeElegivel`/`volumeDaSessao`) lido nos 5 pontos; CSV com unidade.
  Do R3-6 da spec seguem também: faixa de reps invertida (N no editor, S no schema do link) e `listStudents` lendo
  cada coleção uma vez (H).
- R3-7 (P1, S): o comportamento muda. Com dor marcada, nenhuma sugestão de carga (nem "Manter") e campo de carga
  vazio; "Dor marcada" visível no texto do envio; dor nunca no analytics.
- R3-8 (P2, H): Hoje com "Treino de hoje registrado" (completude quando houver `plannedSets`) e o aviso de 7 a 13 dias.
- R3-9 (texto, H) + R3-18 (P2, H): privacidade em três blocos (beta no aparelho, o que vai pelo WhatsApp, nuvem quando
  existir), aviso único "Quem tiver o link consegue ler…", sem "em conformidade", Termos sem cobrança no beta, FAQ,
  âncoras, rótulo anual verdadeiro, link do blog fora (decidido na rodada: o dono não abriu o domínio, mas a main do
  repositório mostra autores com registro profissional fictício) e a landing sem prometer que o aluno devolve o treino
  sozinho.
- R3-11 (P1, N): o resumo do questionário nunca diz "Nenhum sinal de alerta" com alerta azul; A-PARQ-INCOMPLETO também
  fora do modo junto. R3-12 (P1, N): nota do cardápio sem "mantendo a quantidade".
- R3-13 (P2, L): "Remover aluno" + restaurar não traz a saúde de volta no mesmo aparelho.
- R3-14 (P2, S): CSV não executa fórmula. R3-15 (P2, S e H): "recebidos", não "feitos", no modo local. R3-16 (P2, S):
  meta da semana com uma regra só. R3-17 (P2, L): o envio da ficha diz o que vai no link.
- R3-19 (P2, Fundação): analytics filtra propriedades por evento em tempo de execução.
- R3-20 (P2, revisão e QA): lente "leitor de tela" com script fora do app.
Se faltar tempo, sai primeiro: R3-20, R3-16, R3-15, R3-17, R3-14, R3-19, R3-18, R3-13, R3-8. Não cortar: R3-1, R3-6 A,
R3-7, R3-4 com R3-10, R3-11, R3-12, R3-5, R3-3, R3-9, R3-6 B, R3-2.

**Vai para M-B.** Aceites novos do RM-07 (erro da geração visível), RM-15 (foco volta a quem abriu o diálogo) e RM-24
(maiúsculas acentuadas); o mínimo do RM-26 já entra no aceite do R3-2; o laço sem sinal do RM-02 virou o R3-10; lente 6
e passadas com TalkBack, VoiceOver e tablet; roteiro §7 (campo 30 → 35; aviso do iPhone no silencioso, se confirmado);
E2-a11y-orientacao (P3). Arquivos que a R3 toca antes da M-B, nunca em paralelo: site-chrome.tsx, (site)/page.tsx,
diet-demo.tsx, alunos/page.tsx, conta/page.tsx e resumo-aluno.tsx.

**Gate da nuvem (nada agora).** C-01 (vínculo redirecionável), C-03 (fila descarta treino), C-04 (histórico cortado em
80) e a matriz E2E multiator são P0 antes de existir `NEXT_PUBLIC_SUPABASE_URL` em produção; C-02, C-05, C-06, banco
real, rede e concorrência são P1; troca de conta offline e C-07 são P2; CSP, checkout, README como runbook, textos e
remetente do link vêm antes de ligar ou de cobrar. Correções numa migração 0003, forward-only.

**Depois (motivo ou gatilho).** Biblioteca com mídia licenciada (licença e revisão); RIR/RPE avançado; filtros por
motivo (carteiras pequenas); editor compacto no desktop; redesenho do Hoje, com estado de cuidado, descanso planejado e
pausa que não zera a sequência (dados do piloto); lembretes (sem push confiável no PWA); check-in semanal; nuvem (gate
acima); unidade original da dieta no item e no link (o piloto pedir); lembrar em /receber a escolha manual de aluno
(aparelho do personal recriado sem cópia, raro); aviso de treino aberto em outra aba (relato de série perdida); editar
série salva (marcas suspeitas no piloto); cifra dos links (teste em aparelhos; sigilo exige a chave fora do link);
senha na cópia (exige recuperação e suporte); IA com teto de gasto (o dono ligar a IA); ensino no momento certo e tempo
por série (piloto); carteira com mais de 20 alunos; eventos novos só com a função (nunca `next_action_selected`). P3
baratos só como carona no arquivo já aberto: E2-relatorio-sem-base (no R3-15) e E2-meta-snapshot (no R3-16); os demais
(E2-mais-seguro, E2-cadastro-padroes, QA-24 e E2-ameaca-wipe, QA-33, E2-flag-questionario, E2-prazo-retencao) ficam
para a próxima rodada.

**Não fazer (motivo).** "Conferido pelo personal", recorde dourado, "Salvar e enviar" e diário alimentar (já
rejeitados pelo dono); rankings, streak diário e feed social (fora do MVP); PRs separados. Do adendo: recusar a cópia
por exercício próprio sem definição (recusaria cópias legítimas); marcador `sr:restore:pendente` (mais uma escrita que
pode falhar); "Manter {carga}" ou carga pré-preenchida com dor (manutenção automática); "Continuar o Treino B" no card
do Hoje (segunda sessão no mesmo dia); derivar séries planejadas de `sets.length` (subconta); equivalência de alimentos
calculada na nota (orientação nova, decisão do dono); linha de "dados de saúde" na cópia do aluno (DECISIONS de 26/11:
aviso só para o personal); "restaurar traz de volta" no diálogo de restaurar (falso depois do R3-13); enfraquecer a
frase do IP; duas soluções no filtro de analytics (uma allowlist; o regex vira teste); recusar no schema o PAR-Q pela
metade (perderia respostas antigas; a triagem sinaliza); manter marcas de exclusão depois de "Apagar tudo" sem decisão
do dono; chamar o link de "seguro", "protegido" ou "criptografado"; "comunicar prontidão" do questionário offline;
bloquear sempre treinos de B em A no /receber (há caso legítimo; vale a confirmação); adiar a M-A; marketplace,
afiliados e anúncios; esconder o menu em paisagem (E8). As decisões que são do dono estão listadas na triagem.

**Fundação: o que mudou em relação à spec e ao adendo.**
- **Filtro de analytics na drenagem, listas fora do primeiro carregamento (R3-19).** `ALLOWED_PROPS` (`satisfies
  Record<EventName, readonly string[]>`) e `filtrarProps` ficam em `src/lib/analytics-props.ts`, importado só por
  posthog-init.ts, que entrega o filtro a `anexarPosthog`; a fila e as chamadas seguintes passam por ele antes de ir
  ao SDK. O adendo dizia "em `track()`, antes de enfileirar"; a fila fica só em memória e nada sai do aparelho antes
  do SDK, então o efeito para a privacidade é o mesmo, e as listas (ESTIMATIVA do adendo: ~1,5 KB gzip) não entram em
  rota nenhuma no load. Em analytics.ts entram só a variável do filtro e a chamada (ESTIMATIVA: menos de 0,1 KB; a
  integração mede / e /abrir). Em desenvolvimento sem token, `track` pede analytics-props.ts por `import()` só para
  avisar (fora do build de produção). Descarta chave fora da lista, texto com mais de 64 caracteres e valor que não é
  número, booleano ou null; o aviso cita a chave, nunca o valor. DROP_PROPS continua; o regex FORBIDDEN virou teste.
  Um teste lê todas as chamadas a `track()` pelo verificador de tipos e falha com chave fora da lista.
- **`workout_completed.minutes` (duração bruta) sai da lista; entra `minutos_ativos`** (`FaixaMinutosAtivos`, com
  `faixaMinutosAtivos` em session-time.ts). Até a trilha S trocar a chamada, a duração não sai no evento (exceção
  documentada no teste do inventário). Motivo: a spec pede faixa de minutos ativos, nunca o bruto.
- **Sugestão com dor tipada em progression.ts**, onde o tipo já morava: `SuggestionKind` ganha `"dor"` e
  `LoadSuggestion` vira união em que `kind: "dor"` só aceita `loadKg: null`. `parseDraft` (workout-draft.ts) passou a
  zerar a carga de uma sugestão "dor" vinda do rascunho, para o tipo fechar.
- **Leitores de session-time.ts implementados, não neutros.** `activeMinutes`, `sessionCompleteness` e
  `faixaMinutosAtivos` seguem a regra literal da spec e do adendo (sem `activeMin`, bruto só até 180 min; sem
  `plannedSets`, `planejadas` null) e têm teste: o Hoje (H) e a costura dependem deles em paralelo. A gravação de
  `activeMin` e de `plannedSets` é da trilha S.
- **`volumeElegivel` e `volumeDaSessao` implementados** (convenção do R3-6 B, com teste). `sessionVolume` não mudou: a
  troca dos leitores é da trilha S.
- **`fichaLinkMatch` e `perfisDeEntrada` com retorno neutro** (o comportamento de hoje); a trilha L preenche.
- **`comFotoDoArmazenamento(fn, incompleta?)`**: foto em memória de `sr:v1:*` e `sr:sent:*`; em qualquer erro volta à
  foto (primeiro apaga as chaves novas, depois regrava as que mudaram, as que encolhem a cota antes) e confere. Cota →
  `DataError(TEXTO_COTA_LOCAL, "limit")`; outro erro sobe intacto (os erros tipados de quem chama continuam
  reconhecíveis); volta que falha → `ArmazenamentoIncompleto` com o texto da restauração ou o que quem chama passar
  (link de ficha e retorno de treinos precisam de texto próprio). Pode ser aninhada. Fotos (IndexedDB) e o rascunho
  (`sr:draft:*`) ficam fora da foto.
- **Texto único de cota no modo local** em toda gravação do repositório local: "Não coube neste aparelho. Nada foi
  alterado. Libere espaço e tente de novo." (sai "crie uma conta na nuvem"). "Nada foi alterado" vale para a gravação
  que falhou e, com a foto, para as operações de várias gravações. Risco residual: operações locais de várias
  gravações fora da foto (ficha ativa ao salvar, cadastro de aluno, exclusão de conta) podem parar no meio com a cota.
- **CSV em `domain/export-csv.ts`**, reexportado por export.ts (nenhum importador mudou; `downloadText` ficou em
  export.ts). Os testes de CSV moram em arquivos mistos e continuam lá.
- **`components/send-to-coach.tsx`** com `usePendingWorkouts`, `useSessionDelivery` e `SendToCoach`, reexportados por
  transfer-share.tsx. Contrato do hook: `{ toSend, prepared, declareSent(ids), dismiss(ids) }`, com o comportamento de
  antes até a trilha L mudar: `prepared` vazio, `declareSent` grava na lista antiga, `dismiss` não faz nada. Hoje e
  Histórico leem `toSend`.
- **Duas abas (R3-4, item 4): limitação conhecida.** Um rascunho por usuário e nenhum ouvinte de `storage` na sessão:
  vale a última gravação, e séries marcadas na outra aba podem sumir (HIPÓTESE, não reproduzida). O aviso fica em Depois.

**Ficam para a costura ou a integração registrar** (dependem do que as trilhas fizerem): a escolha do R3-10
(`history.replaceState` ou marca no rascunho); o limiar de "parcial" e se a meta semanal conta dias distintos (R3-4);
a convenção do volume (R3-6 B); a mudança da promessa do diálogo de restaurar (R3-6 A.4) e a frase que substitui a de
"Remover aluno" + restaurar (R3-13); a §6.2 da spec da anamnese e o D-20 (R3-11); a regra única da meta (R3-16); o link
do blog fora e a correção da pendência do IP (R3-9); e o peso medido do R3-19 em / e /abrir.

## 2026-11-27 — Rodada 3, costura: pontas ligadas e desvios das trilhas

**Pontas ligadas na costura.**
- **Hoje** (H + L + S): banner forte só com `toSend` e linha dos copiados com [Já enviei] [Copiar de novo] [Dispensar]
  (hook do L, tela do H); card "Treino B registrado hoje · 1 de 24 séries" pelo `plannedSets` (`completude`); "Sua
  semana" com "2 de 3" e, embaixo, "1 parcial" (`parciaisNaSemana`, session-time.ts), só com meta e só com 1 ou mais.
  Sem meta, o card mostra o volume e nenhum rótulo de parcial.
- **/alunos**: a linha do aluno ganha "· 1 parcial" depois de "2 de 4 na semana" (`StudentSummary.partialWeek`,
  calculado em `summarizeStudent` pela mesma regra; vale para o local e, quando existir, para a nuvem).
- **Duração**: nenhum leitor faz `finishedAt − startedAt` fora de `activeMinutes` (session-time.ts). Hoje e /alunos
  não mostram duração de treino (o "cerca de N min" do Hoje é a estimativa da ficha, não do treino feito).
- **Volume**: nenhum leitor usa `s.volumeKg` (Hoje por `volumeDaSemana`, relatório, CSV, página do aluno, Histórico,
  Evolução e sessão por `volumeDaSessao`/`volumeElegivel`; demo.ts grava o cache por `sessionVolume`, que delega).
  `sameSession` passa a ignorar `volumeKg`: o cache recalculado na chegada pelo link não faz um treino igual virar
  "atualizado" no /receber nem "diferente" no plano de restauração. Com isso o pedido do L (recalcular o `volumeKg` em
  `importTreinos`) já está coberto: `parsePacket` recalcula e a comparação ignora o cache.
- **Dor no treino recebido** (S): a prévia do /receber mostra "Dor marcada: {exercícios}" em cada treino com dor, com
  ícone (como a página do aluno e o Histórico).
- **Conta** (L + H): no modo local, o "Sair" explica "Seus dados continuam neste aparelho; para voltar, toque no seu
  nome na entrada." (`aria-describedby`) e leva a /entrar ("Perfis neste aparelho"); na nuvem, segue para /. A
  autorização de saúde diz "Fica neste celular; só vai para o personal o que você enviar." no modo local (R3-9 item
  5); na nuvem fica o texto de antes ("Só eu e o personal que eu aceitar temos acesso."), que só lá é verdadeiro.
  "Apagar dados deste aparelho" também tira `sr:hoje-retomar:*` (o "Dispensar" do convite de retomar).
- **Frase curta das cópias** (R3-9 item 4): `TEXTO_COPIAS_ANTIGAS` ("Cópias de segurança feitas antes continuam com
  esses dados. Apague os arquivos se não precisar deles.") no fim de `TEXTO_REVOGAR`, do diálogo "Apagar respostas" e
  do "Remover {nome}?" (só no ramo de remover; o "Desvincular" da nuvem não). NÃO entra no diálogo de restaurar. A
  spec da anamnese (§11.2) dizia `TEXTO_REVOGAR` literal: o literal continua, com a frase depois.
- **Aviso do link** (R3-17) no SendDietPanel e no SendFichaLink (save-summary.tsx, fora da barra compacta; substituído na
  correção da revisão de 28/11: o aviso também na barra compacta), só com o
  envio liberado: sem ficha nem cardápio, ou com alteração por salvar, o aviso falaria de outro link. Carona do R3-3 no
  SendDietPanel: a cópia que falha mostra o mesmo texto do CopyButton e não registra o toque.
- **Analytics**: a exceção `workout_completed.minutes` saiu do teste do inventário (a sessão já manda
  `minutos_ativos`). Nenhuma chave nova em `track()` nas trilhas.
- **Comentário de `semAlertasTexto`** (anamnese-types.ts) descreve os três casos do R3-11.
- **Meta semanal: continua contando sessões** (Hoje, /alunos e relatório, sem mudança). O adendo recomenda dias
  distintos; trocar muda os três juntos (`sessionsThisWeek` e report.ts) e o "150%" do repro só aparece com dois
  treinos no mesmo dia. Fica para o dono decidir.
- Peso: `summarizeStudent` (repository.ts, carregado pelo AppProvider em todas as rotas) passou a importar
  session-time.ts; /entrar, /abrir, /receber e /questionario já o tinham pelo transfer.ts. ESTIMATIVA para / e /testar:
  menos de 0,5 KB gzip (só `parciaisNaSemana` e `completude`). A integração mede.

**Trilha L (R3-1, R3-6 A, R3-13, R3-3, R3-17).**
1. "Manter" o personal como perfil de entrada também tira o vínculo e os exercícios próprios do link, não só o
   contato. Sem isso o aluno do link entraria no painel do personal, e a próxima cópia o tornaria aluno dele.
2. `importTreinos` pede `confirmedOther` também com link de outro personal (o adendo só pede o aviso na tela; a camada
   garante que a tela o mostrou). Mesmo personal e aluno do link: nada muda.
3. Contato do personal = regra do adendo + "criador de conteúdo" (quem criou ficha ou dieta de aluno sem
   `managedBy`), sem campo novo: depois de "Trocar de personal", o contato antigo não aparece como perfil de entrada.
4. "Perfis neste aparelho" fica em transfer-client.ts (não pesa no app-context); no app-context só `continueAsLocal` e
   `perfisDeEntrada`.
5. A restauração lê `sr:v1:{programs,sessions,metrics,diets}` direto, uma vez (`colecaoLocal`): o repositório não lê
   por id entre perfis.
6. R3-13 substitui a frase "Aluno inexistente no aparelho continua recebendo a cópia como veio" (entrada de 27/11,
   correção da revisão da rodada 2): sem perfil no aparelho, a cópia passa pelo mesmo corte das rodadas marcadas ou
   respondidas antes da marca mais nova. Sem marca nenhuma, a saúde volta: é o limite do modo local.
7. Plano de restauração: muda a promessa do diálogo (as linhas do plano no lugar de "os mesmos registros são
   substituídos"); treino diferente dos dois lados fica o do aparelho; medida diferente entra a da cópia; ficha e
   dieta, a mais nova pelo `updatedAt` (empate com conteúdo diferente: a cópia, como antes; data ilegível nunca vence);
   a ficha ativa continua a do aparelho. Relógio mexido para trás pode fazer uma edição parecer mais velha.
8. R3-3: copiar de novo depois de "Já enviei" volta a "preparado" (vale o fato mais novo). Dispensar vale só para os
   toques anteriores.
9. R3-17: o aviso cita peso, altura e limitações, não sexo nem ano de nascimento, para caber a 360 px.
10. /abrir: o perfil do link que já está no celular é atualizado, nunca duplicado (busca só por `remoteCoach.id` e
    `studentRef`, só perfil de entrada, só com exatamente um). Sem perfil aberto, entra como "mesmo"; com outro aberto,
    "Este link é do perfil de {dono}" com "Atualizar o perfil de {dono}" e "Voltar".
11. Homônimos: com o mesmo primeiro nome, as telas usam o nome inteiro; com nomes iguais, "Mesmo nome, outro cadastro
    de {personal}."
12. "Ver como" no /abrir: "Voltar ao painel" leva a /alunos; no /receber o personal fica na página.
13. Restaurar que falha mantém o diálogo aberto com o erro e "Tentar de novo"; o perfil com rodadas omitidas só abre
    em "Continuar" (o aviso do R3-13 sumia no redirecionamento).
14. CopyButton vira um bloco (`flex-1 flex-col`): o botão e a linha de falha juntos em qualquer fila.
15. /receber: o aviso de outro personal vem antes da escolha; o botão de confirmação usa o nome inteiro do aluno.

**Trilha S (R3-7, R3-4, R3-10, R3-6 B, R3-14, R3-15, R3-16).**
- R3-10: as duas soluções. `resumeSaved` usa `history.replaceState` (sem navegação sem sinal) e grava `resumedAt` no
  rascunho; a regra das 6 h (`decidirRascunho`) conta da retomada. Só uma delas não cobre "recarregar continua no
  treino" com rascunho antigo, nem depende do service worker no recarregamento forçado.
- R3-4: um limiar só, 30 min (`PAUSA_LONGA_MS`): intervalo de até 30 min conta inteiro; acima disso sai inteiro, com
  "Você ficou {X} fora. Esse tempo não entra no treino." Minutos de cardio marcados justificam o intervalo. Relógio que
  volta não soma. Rascunho antigo sem relógio: sem `activeMin`, vale a duração registrada até 180 min, rotulada
  "início ao fim". O esboço da spec (cortar acima de 20 min para 20) criava um degrau e contradizia o aviso.
- Completude: `plannedSets` = séries no treino ao finalizar (inclui as acrescentadas). "{feitas} de {planejadas}"
  sempre que menor; o rótulo "parcial" só abaixo de 50% (`LIMIAR_PARCIAL`).
- Volume, convenção única: carga × reps só em série feita contada em reps (`unitOf`); assistida, tempo e peso
  corporal sem carga dão 0; unilateral não dobra. `volumeKg` é cache, recalculado no Finalizar e na chegada pelo link.
- Dor: treino sem nenhuma série feita continua sem salvar (a dor de quem parou o treino inteiro não fica). Trocar o
  exercício tira o "Senti dor" dele. Desmarcar no resumo tira do que é gravado e enviado o exercício que só estava
  lá pela dor (a tela continua mostrando). "Senti dor" é caixa opcional, nunca obrigatória, nunca no analytics.
- Campos novos do link tolerantes (`.optional().catch(undefined)`): valor malformado some e o link nunca é recusado.
  `TRANSFER_VERSION` continua 1.
- Correção dos minutos depois de salvar (a spec diz antes): o treino já é gravado no Finalizar; a correção grava de
  novo e marca "(ajustado)", como sentimento e anotação.
- Relógio do cabeçalho pelo tempo ativo (sem isso o treino de ontem retomado mostraria "1440:00"); conta o intervalo
  sem atividade só até 30 min e, passado isso, volta ao tempo ativo gravado (correção da revisão: antes parava em
  +30 min, que o resumo nunca gravava); rascunho antigo mostra a duração só até 180 min.
- Aviso de pausa no rodapé fixo (a retomada rola até o exercício e esconderia um aviso no topo).
- R3-14: `cell()` põe apóstrofo em texto que começa com `=`, `+`, `-`, `@` (também depois de espaços), TAB ou CR;
  números nunca. R3-15: no modo local, "Treinos recebidos", "Frequência pelos treinos recebidos" e "N de P treinos
  combinados recebidos" no relatório e no texto do WhatsApp. R3-16: meta por `weeklyGoal` na página do aluno e
  `reportGoal` no relatório; "de {meta}" só em "Esta semana" e a nota "Combinados pela frequência atual: N treinos por
  semana." (E2-meta-snapshot). E2-relatorio-sem-base: "Nenhum exercício com carga tem dois registros no período para
  comparar."
- Os testes de texto pedidos em transfer.test.ts e report.test.ts estão em transfer.r3.test.ts e report.r3.test.ts.

**Trilha N (R3-11, R3-12, R3-5, faixa do R3-6).**
- R3-11 altera a §6.2 da spec da anamnese e o D-20 (o D-30 continua): com algum alerta azul e nada mais forte, "Há
  cuidados para revisar nas respostas de DD/MM (veja abaixo). Nenhum deles trava ou limita a ficha. Isso não
  substitui a avaliação presencial." e ícone `Info` em steel (neutro; o azul é o tom dos cartões logo abaixo). Com
  A-GESTANTE-OK, "Nenhum deles trava a ficha." (o token ajusta a ficha, "não limita" seria falso). A-PARQ-INCOMPLETO
  passa a valer fora do junto, sem recusar o pacote.
- R3-5: medida explícita depois de uma contagem vence a porção padrão; "cada" multiplica, "no total" usa a medida
  inteira, sem nenhum dos dois o item fica "confira" com as duas leituras (no total parcial entra a menor). ml → g só
  para `ML_IGUAL_G` (foods.ts), com a conversão visível. Entradas cruas da TACO (`arroz_cru`, `macarrao_cru`,
  `feijao_cru`); "cru" sem entrada crua fica "confira" (sem o apelido "feijão preto cru", que mudava a ordem da busca).
  Pacote sem peso = 100 g com "confira"; teto de 3 kg por item com "confira". Corrigida a vírgula decimal ("0,5 kg"
  dava 3000 g). A unidade original continua sem ser gravada (Depois).
- Resumo parcial diz "item(ns) não reconhecido(s)", não "linha(s)" (dois trechos podem estar na mesma linha); o pedido
  varia com o que falta conferir. No total parcial também saem "Distribua a proteína" e "Não encontrei salada".
- Revisão na Dieta: itens da IA editáveis, e depois da correção as dicas da IA saem com uma linha explicando (o motor
  não refaz dica de item sem `foodId`). "Não contar" por trecho não lido (decisão explícita da pessoa). "Usar como
  cardápio" com item a conferir não pede confirmação, só a linha "1 item ainda está para conferir…". Teto de 3000 g na
  revisão; o editor do cardápio continua com 2000. Região viva "Análise pronta. {resumo}" e, depois de cada correção,
  "{o que mudou} Total [parcial]: …" (800 ms de espera ao digitar). Foco: remover vai para a quantidade do item
  seguinte; "Não contar" vai para o próximo "Não contar"; escolher opção ou "Está certo" vai para a quantidade.
- R3-12: nota nova do cardápio ("Cardápio de referência montado para as suas metas. Para trocar um alimento, edite o
  item: o total do dia é recalculado."); a frase da água fica até a decisão do dono; dieta já salva não é reescrita.
- R3-6 (editor): a faixa invertida troca Mín e Máx ao sair do campo (antes igualava) e anuncia "Faixa posta em ordem:
  de 8 a 12."; fichas antigas salvas invertidas só se ajeitam na primeira edição ou salvamento (`normalizeForSave`).
- O teste da matriz chama-se nutrition.handoff.test.ts (o adendo dizia nutrition.r3-5.test.ts).
- Redação final do texto de saúde (frase do cuidado, nota do cardápio, frase da água) fica com o dono.

**Trilha H (R3-9, R3-18, R3-2, R3-8, listStudents).**
- Link do blog fora (site-chrome.tsx) enquanto a main tiver autoria ou credenciais não comprovadas; volta em 2 linhas
  se o dono confirmar que o domínio não mostra esse bloco.
- R3-18: o parágrafo do personal na landing perdeu "Pare de mandar ficha em PDF e cobrar foto de carga pelo WhatsApp."
  e o "no painel" da redação do adendo. O aceite pede até 4 linhas a 360 px; medido com Archivo 17 px: texto do adendo
  5 linhas, com a frase do PDF 6, o escolhido 4. O dono pode reescrever.
- R3-9 item 3: "Discard client IP data" está ligado no PostHog desde 21/11 e o questionário manda `$ip` null; a
  pendência da costura do questionário (26/11, "ligar 'Discard client IP data'") está desatualizada. Esta entrada
  corrige; a antiga fica. A frase do IP na política fica. Reconferir no painel do PostHog antes de publicar.
- R3-9: política em três blocos (aparelho, WhatsApp, nuvem "hoje não disponível"); o aviso "Quem tiver o link consegue
  ler…" fica uma vez, no bloco do WhatsApp, valendo para todos os links. Termos com "Beta sem cadastro" e "No beta não
  há cobrança.". Rótulo anual: "2 meses grátis" só quando o anual é exatamente N mensalidades (Personal); senão
  "economia de R$ X" (Pro, R$ 89,80). O preço não muda (a recomendação ao dono continua: Pro anual R$ 199). Textos da
  política, dos Termos e da landing feitos na etapa 1 (o texto é o item).
- R3-2: `NEXT_PUBLIC_BUILD_SHA` (7 caracteres de `VERCEL_GIT_COMMIT_SHA`, ou "local") e `NEXT_PUBLIC_BUILD_AT` pelo
  `env` do next.config; `GET /api/versao` = `{ sha, at, protocolo, copia }`, no-store, force-dynamic; o formato do sha
  é conferido de novo em src/lib/versao.ts (arquivo novo: route.ts não exporta funções avulsas e o next.config não
  importa de src). Troca o teste antigo "nenhum valor de process.env com mais de 8 caracteres" (o `at` é ISO). O
  rodapé "Versão {sha} · dd/mm · links v{N}" aparece na Conta para todos os perfis, inclusive teste e "Ver como aluno";
  a página só renderiza no navegador, então o fuso não diverge na hidratação.
- R3-8: convite de retomar de 7 a 13 dias de calendário (`RETOMAR_APOS_DIAS`); de 14 em diante, o aviso de volta de
  sempre. "Ficou parcial" só para o último treino, se não for de hoje e tiver menos de 7 dias. Dois treinos no mesmo
  dia: "2 treinos registrados hoje", sem completude. Sem "Continuar" no card. Com treino registrado hoje, o card
  "Treino B registrado hoje · 1 de 24 séries" (o título é a própria linha, para não repetir "registrado hoje") toma o
  lugar do card do próximo treino, que fica recolhido em "Ver o próximo treino" com "Começar o treino C agora"
  secundário. O "Dispensar" do convite grava `sr:hoje-retomar:{userId}` = id do último treino (fora de `sr:v1` e da
  cópia; a costura incluiu a chave no "Apagar dados deste aparelho"); treino novo seguido de outra pausa traz o
  convite de volta.
- R3-3 no Hoje: falha ao gravar "Já enviei" ou "Dispensar" diz "Não deu para registrar neste aparelho. Tente de novo." e
  a linha fica; "Dispensar" nunca vira confirmação ("Lembrete dispensado. O treino continua no Histórico.").
- R3-6: `listStudents` local lê cada coleção uma vez e agrupa por aluno (antes, 3 leituras da coleção inteira por
  aluno); resultado idêntico (teste de equivalência).
- Os testes de função pura do R3-8 estão em hooks.r3.test.ts (não em hooks.test.ts).

## 2026-11-27 — Rodada 3, integração: build, links antigos, peso e uma correção de grafo

**Estado.** `npx tsc --noEmit` limpo; `npx vitest run` com 104 arquivos e 2.321 testes verdes (o maior,
engine.test.ts, leva 25 s; nenhum arquivo perto de 60 s, nada dividido); `npm run build` sem erro, com
`.env.production.local` só durante o build (token FICTÍCIO do PostHog, para o pacote ficar igual ao de produção) e
apagado depois. Sem commit nem deploy.

**Emendas conferidas (passo 4 do adendo).**
- Nenhum TODO nem esqueleto com retorno neutro nos arquivos da rodada: todo `return null/[]/0/false` acrescentado é
  guarda de entrada.
- Links e cópias de ANTES da rodada abrem. As fixtures foram geradas com o código da M-A (50b5d58, produção), por um
  teste rodado numa extração desse commit: ficha com dieta e exercício próprio, treinos, pedido e respostas do
  questionário, cópia v2 do personal, cópia v2 do aluno e v1. Somam-se os links da interface do 11de1ab (kit da rodada
  M). Ficam em `src/lib/integracao.r3.fixtures.ts`; o teste é `src/lib/integracao.r3.test.ts` (11 testes).
  - O teste cobre: link de ficha num aparelho vazio entra como perfil novo e, reaberto, atualiza sem duplicar;
    retorno de treinos sem `plannedSets` e sem dor registra 2 treinos, sem completude inventada, com o volume
    recalculado; reabrir o mesmo retorno não duplica; pedido e respostas abrem; cópias v1 e v2 restauram num aparelho
    limpo; restaurar 2 vezes dá as mesmas contagens.
  - O schema aceita `plannedSets`, `activeMin` e `pain` malformados, descartando só esses campos. Bem formados,
    passam.
  - No build de produção, a 360 px, a mesma lista abre no navegador sem erro nem rolagem horizontal. As cópias
    restauradas pelo /entrar mostram o plano antes de confirmar.
- `/api/versao` responde exatamente `{ sha, at, protocolo: 1, copia: 2 }`, com `cache-control: no-store`. O `sha` é
  "local" sem `VERCEL_GIT_COMMIT_SHA`. O `at` não muda ao reiniciar o `next start`, é o mesmo valor inlinado no pacote
  do navegador, e o rodapé da Conta mostra "Versão local · 27/11 · links v1", batendo com a API.
- Analytics: nenhuma chave de dor em evento nenhum (analytics.allowlist.test.ts); `workout_completed` leva só a faixa
  `minutos_ativos`.
- spec-m §5:
  - Nenhum import estático novo de generator, exercises, foods, zod, posthog ou supabase em /abrir, /questionario,
    /receber, /entrar, app-context.tsx ou pwa.tsx. Os módulos novos que entram ali são puros: link-identity,
    perfis-de-entrada e completude.
  - O kit confirma que nenhuma das rotas medidas carrega posthog ou supabase antes do `load`.
- Roteiros de navegador rodados no build final, porta 3572, com a medição de uso abortada:
  - `rodada3/e2e/restaurar-dois-contextos.js` (trilha L): 15 de 15 passos. Inclui o R3-6 A.5 (dois contextos: o
    aparelho B restaura e vê 2 alunos, o NOME do exercício próprio e 1 treino), o "Ver como" + link, "Voltar" sem
    gravar e "Perfis neste aparelho" nos dois aparelhos.
  - `rodada3/integ/r3-10-offline.cjs` (R3-10, SW ligado):
    - o rascunho de 7 h com série feita pergunta com rede;
    - sem sinal, um toque em "Continuar aquele treino" abre o treino com a série marcada e o aviso "Você ficou 7 h
      fora", sem a pergunta repetida;
    - recarregar sem sinal continua no treino.
  - Âncoras do menu: em 1024×768, "Planos" de /privacidade e de /termos leva a `/#planos` com a seção visível.
  - A 360 px, /, /privacidade e /termos ficam sem rolagem horizontal.

**Correção da integração: código de tela fora do grafo de toda rota.**
- O app-context importava duas funções de link-identity.ts. Por isso as telas e os textos do /abrir e do /receber iam
  para o chunk raiz de TODAS as rotas, porque o Turbopack não poda exportação dentro do módulo.
- O mesmo acontecia com o relógio do treino (session-time.ts), via repository.ts (`parciaisNaSemana`, da costura).
- Agora:
  - `perfisDeEntrada`, `criadoresDeConteudo`, `ehContatoDePersonal` e `ehPerfilDeTesteOuExemplo` moram em
    `domain/perfis-de-entrada.ts`, puro;
  - a completude (`sessionCompleteness`, `completude`, `completudeLinha`, `parciaisNaSemana`, `textoParciais`,
    `LIMIAR_PARCIAL`) mora em `domain/completude.ts`;
  - link-identity.ts e session-time.ts reexportam tudo, então nenhum importador nem teste muda de import;
  - app-context.tsx, repository.ts e hooks.ts importam dos módulos pequenos;
  - o teste de pureza de link-identity aceita o import do irmão puro e confere que perfis-de-entrada.ts só importa
    tipos.
- Medido com o mesmo build, antes e depois: o chunk raiz cai 2,2 KB em todas as rotas.
- As rotas que usam esse código passam a levá-lo nos próprios chunks:

  | Rota | Diferença |
  |---|---|
  | / | −2,3 KB |
  | /testar | −2,2 KB |
  | /questionario | −1,3 KB |
  | /abrir | +0,3 KB |
  | /receber | +0,1 KB |
  | /hoje | +0,2 KB |
  | /alunos | +0,5 KB |
  | /entrar | +1,1 KB |
  | /sessao | +1,6 KB |

- Somando as 9 rotas, o saldo é −2 KB. Ficou assim porque a landing, o /testar e o link do questionário são primeiro
  contato, sem service worker aquecido. A /sessao costuma abrir pelo SW aquecido.

**Peso por rota** (kit da rodada M, `ETAPAS=peso`, KB gzip-6 dos scripts citados no HTML, sem noModule). Rótulo
`r3-integ` contra `ma2` (M-A final):

| Rota | M-A | R3 | Diferença |
|---|---|---|---|
| / | 220,3 | 225,4 | +5,1 |
| /entrar | 260,6 | 271,5 | +10,9 |
| /abrir | 259,2 | 269,3 | +10,1 |
| /questionario | 316,9 | 325,8 | +8,9 |
| /receber | 296,5 | 306,0 | +9,5 |
| /testar | 214,9 | 219,8 | +4,9 |
| /hoje | 317,3 | 293,3 | −24,0 |
| /sessao | 323,6 | 338,2 | +14,6 |
| /alunos | 316,2 | 326,9 | +10,7 |

O total de cada rota é MEDIDO. A atribuição abaixo é ESTIMATIVA: tamanho isolado de cada módulo (esbuild minificado
+ gzip-6, M-A contra agora) e busca de textos nos chunks.

- **R3-19 (meta de até 1 KB): cumprida.** No caminho do `load` entra só a variável do filtro e a chamada em
  analytics.ts, com +0,03 KB isolado.
  - As listas (`analytics-props.ts`, cerca de 1,6 KB isolado) estão só no chunk do SDK, que posthog-init.ts baixa 3 s
    depois do `load`. Nenhuma rota cita esse chunk no HTML.
  - O filtro já nasceu na drenagem, a alternativa do adendo, então não houve segunda medição.
- **Todas as rotas, +4,9 KB no chunk raiz.** Partes:
  - leitor de alimentos do R3-5 (nutrition.ts, cerca de 1,8 KB). Está na raiz porque data/demo.ts, importado de forma
    estática pelo app-context desde antes da M-A, usa `buildDietTemplate`;
  - validação, plano de restauração e R3-13 em export.ts (cerca de 1,1 KB), que entra pela local.ts e pela pwa.tsx;
  - foto do armazenamento e `listStudents` numa leitura em local.ts (cerca de 0,7 KB);
  - dor e volume elegível em progression.ts (cerca de 0,3 KB);
  - entradas cruas em foods.ts (cerca de 0,2 KB);
  - perfis-de-entrada.ts e completude.ts (cerca de 0,4 KB cada).
- **/ (+5,1) e /testar (+4,9):** só o chunk raiz, e na / mais o rótulo "parcial" da demo e o rótulo anual (+0,3).
- **/abrir (+10,1), /receber (+9,5), /entrar (+10,9):** raiz mais 4,6 a 6 KB das rotas de link:
  - identidade e telas do R3-1 (link-identity, cerca de 1,9 KB);
  - transfer-client com importação por identidade, foto, declarações do R3-3 e restauração (cerca de +1,7 KB);
  - relógio e rótulos de duração, que transfer.ts usa no texto do link (session-time, cerca de 1,2 KB);
  - estados de envio em delivery.ts (+0,75 KB);
  - as próprias páginas (+0,3 a +0,9 KB).
- **/questionario (+8,9):** raiz mais cerca de 4 KB:
  - funções do Hoje em hooks.ts (R3-8, cerca de 0,9 KB), que vêm no chunk de componentes que a rota já carregava;
  - campos tolerantes do schema no chunk do zod (+0,7);
  - falha de cópia do CopyButton (+0,3);
  - resumo do R3-11 (+0,15).
- **/sessao (+14,6):** raiz mais cerca de 9,7 KB:
  - tela da sessão com "Senti dor", aviso de pausa e "Corrigir minutos ativos" (+1,5);
  - relógio do treino (+1,2);
  - rascunho e fim do treino (+0,9);
  - envio ao personal e identidade, que chegam pelo lembrete de cópia de segurança e pelo envio (cerca de 4 KB).
- **/alunos (+10,7):** raiz mais cerca de 5,8 KB: os mesmos módulos de envio e identidade, mais as funções do Hoje.
- **/hoje (−24,0):** o Hoje passou a importar `SendToCoach` de send-to-coach.tsx (spec-m §5), não mais de
  transfer-share.tsx. Saem da rota o catálogo e o resumo do questionário, cerca de 35 KB, e entram os cards do
  R3-8/R3-3.

**Mantido, por enquanto:** os acréscimos acima são o código dos itens P0 e P1 nas rotas que os usam. Caminhos para a
M-B, se a medição em aparelho mostrar prejuízo:
- tirar o plano de restauração de export.ts (sai da raiz; muda os imports de dois testes);
- `seedDemo` sob demanda no app-context, para tirar nutrition.ts e generator.ts da raiz (mexe no app-context; é
  decisão da M-B).

## 2026-11-28 — Rodada 3, correção da revisão: o que mudou, desvios e peso

**Estado.** `npx tsc --noEmit` limpo; `npx vitest run` com 105 arquivos e 2.361 testes verdes; `npm run build` sem erro
(com `.env.production.local` só durante o build, token FICTÍCIO do PostHog, apagado depois). Servidor da porta 3572
religado com o build da correção. Sem commit nem deploy.

**Achados corrigidos (todos conferidos antes de mexer; nenhum falso positivo).**
- Restaurar cópia antiga não desfaz mais o registro de envio (R3-6 A.4 + R3-3). `mesclarChaveDeEnvio` (delivery.ts) junta
  cada chave `sr:sent:*` do aparelho com a da cópia: lista antiga por união (teto 500); `:at` e `:ficha` pela data mais
  nova; `:log` por treino e `:decl` por treino e campo, a data mais nova; `:ack` por `nextAck`. Aparelho limpo: a cópia
  entra como vinha.
- Contato do personal anterior (R3-1). Nova chave local `sr:v1:contatos` (só ids; fora da cópia de segurança; sai com
  "Apagar dados"). É gravada dentro da foto em `importFicha` (personal do link que vira ou já é contato, e o personal
  anterior ao "Trocar de personal neste perfil") e em `restoreBackup` (contato criado). A cópia de um PERSONAL
  restaurada tira o id dele da lista (é quem usa o aparelho). `criadoresEContatos` (perfis-de-entrada.ts) é a mesma conta
  no `continueAsLocal`, no `perfisNesteAparelho`, no `importFicha` e no `restoreBackup`. Personal com aluno `managedBy`
  dele continua entrando.
- R3-13: aluno que não estava no aparelho e cujas rodadas todas ficaram de fora volta SEM os tokens do questionário, sem
  os trechos deles nas limitações (o texto do personal fica), sem peso e altura iguais às respostas e sem os passos
  clínicos (`semSaudeDasRodadasOmitidas`, chamada em `restoreBundle`). Feito fora de `mesclarRestauracao` para não mudar o
  teste puro dela (que confere o cadastro de volta). `apagarRespostas` não foi chamado: anamnese-perfil.ts traz zod e o
  gerador para /entrar. A retirada dos trechos é a mesma conta de `mergeLimitations(texto, tokens, [])`, conferida por
  teste de paridade; o `normalize` foi escrito ali para não ligar restauracao.ts ao catálogo de exercícios (RM-10).
  `PASSOS_CLINICOS` passou para anamnese-types.ts (uma lista só).
- Homônimos em "Perfis neste aparelho": a linha de apoio diz o vínculo ("Aluno de Paulo Mendes", "Aluno sem personal",
  "Personal") e, se ainda empatar, "criado em dd/mm"; com o nome inteiro igual, o botão leva o diferencial ("Continuar
  como Rafael Souza (de Paulo)").
- R3-4: o cabeçalho conta o intervalo sem atividade só até 30 min e, passado isso, volta ao tempo ativo gravado. No
  Finalizar, a pausa longa antes do toque vira o aviso do resumo ("Você ficou 8 h fora. Esse tempo não entra no treino.").
- R3-15: o calendário do relatório no modo local do personal diz "Treinos recebidos por dia", "Dias com treino recebido no
  período", "treino recebido" e "nada recebido" (`reportCalendarLabels`); o do aluno não muda.
- R3-9: "Uso do app" saiu da lista do que fica no navegador; um parágrafo logo depois diz que a medição de uso vai para o
  PostHog. "o que você preencher no cadastro" virou "no seu perfil".
- R3-17: o aviso do link aparece também na barra compacta depois de salvar (letra menor). Substitui a exceção "fora da
  barra compacta" registrada na costura.
- R3-3: na falha de cópia, o CopyButton mostra a mensagem inteira (link incluído) num campo só de leitura com
  `ph-no-capture`, e a frase diz "segure o texto abaixo". O SendDietPanel usa o CopyButton (a cópia duplicada saiu).
- R3-6: em /entrar o erro de "Restaurar cópia" vem logo abaixo do link, antes do texto de apoio, e a tela rola até ele
  (`scrollIntoView` com `block: "nearest"`, sem animação). Medido a 360×740: fim do aviso em 740.
- R3-1: o texto de autorização das telas de escolha do /abrir diz "Ao atualizar ou criar o perfil, você autoriza…".
- Desvio do texto da spec: no Hoje, "Copiar de novo" virou **"Enviar de novo"**. O toque abre o diálogo de envio, com o
  ícone de envio, e o rótulo passa a dizer o que o toque faz (o mesmo verbo do resumo, "Enviar de novo para {personal}").
- Privacidade da medição: "Senti dor" (botão do treino e grupo do resumo) com `ph-no-capture`. Também no posthog-init.ts,
  arquivo protegido da M-A, alterado só pela correção:
  - `capture_performance`, `capture_heatmaps` e `capture_dead_clicks` em false;
  - `before_send` descarta `$$heatmap` e `$dead_click` (segunda trava);
  - `cleanBag` recursivo, para `navigationURL` e `$current_url` aninhados dos web vitals.
  Conferido com a configuração remota simulada: 0 `$web_vitals`, 0 `$$heatmap`, nenhum `?k=` nem `#d=` e nenhum
  `$autocapture` do "Senti dor".
- R3-8: com o treino de hoje registrado, o card mostra o nome da ficha, e o aviso de `?ficha=1` aponta para "Ver o próximo
  treino". Nos exemplos, `simulateSessions` não gera treino no dia de hoje (o "Ver como aluno" sempre abre com "Começar
  treino").
- R3-20:
  - "Pular" e "OK" do descanso levam o foco à próxima série por marcar (sem nenhuma, ao "Finalizar treino");
  - o fim do descanso com o foco perdido ou no rodapé foca o "OK";
  - `<main>` no /entrar e no resumo do treino;
  - "Sua semana" com o estado do dia em texto `sr-only`.
  A spec deixava o foco para a lente 6 da M-B. Ficou aqui porque o achado é médio e a correção é pequena.

**Testes que mudaram de asserção por causa de uma correção pedida** (nenhum outro):
- session-telas.r3.test.ts: o relógio parado além de 30 min volta ao ativo;
- costura.r3.test.ts: o aviso na barra compacta e o CopyButton no SendDietPanel;
- hoje-tela.r3.test.ts: "Enviar de novo"; o mock do `useSearchParams` passou a ler o estado do teste;
- analytics.fila.test.ts: as três opções novas do init, com o caso de web vitals, mapa de calor e clique morto.
Só o caminho de import mudou (de export.ts para restauracao.ts) em export-restaurar, export.restauracao, export,
transfer e transfer-client.restauracao: o Turbopack não descarta reexportação sem uso (o CSV, só reexportado por
export.ts, estava no chunk raiz), então export.ts não reexporta a restauração. Testes novos:
- correcao-revisao.r3.test.ts (22);
- casos novos em transfer-client.restauracao, transfer-client.r3-1, link-identity, session-time e hoje-tela.
O teste negativo do R3-20 foi feito num build local: sem o aria-label do "Mais ações", o leitor-de-tela.js sai com 1 e
aponta `button#mais-…` em /sessao. Com o aria-label de volta, saem 0 problemas.

**Peso (achado da integração).** Três módulos separados, sem mudar comportamento:
- `domain/nutrition-base.ts`: metas, itens, totais e o cardápio-base. data/demo.ts, diet-share.ts, Hoje, Conta, cadastro
  e diet-read importam daqui. nutrition.ts reexporta tudo e fica com o leitor de texto livre, que saiu do chunk raiz e das
  rotas de link.
- `domain/restauracao.ts`: a leitura da cópia e o plano de restauração. Saíram de export.ts, que entra em todas as telas.
- `lib/link-client.ts`: o que os links gravam e o registro de envio. /abrir, /receber, /entrar, send-to-coach e
  use-ficha-link importam daqui. transfer-client.ts ficou com a cópia de segurança e a restauração e reexporta link-client:
  nenhum teste muda de import.

Kit da rodada M, `ETAPAS=peso`, KB gzip-6 sem noModule; rótulo `r3-fix` contra `ma2` e `r3-integ`:

| Rota | M-A | Integração | Agora | Agora − M-A |
|---|---|---|---|---|
| / | 220,3 | 225,4 | 223,0 | +2,7 |
| /entrar | 260,6 | 271,5 | 267,1 | +6,5 |
| /abrir | 259,2 | 269,3 | 260,2 | +1,0 |
| /questionario | 316,9 | 325,8 | 318,0 | +1,1 |
| /receber | 296,5 | 306,0 | 297,0 | +0,5 |
| /testar | 214,9 | 219,8 | 211,6 | −3,3 |
| /hoje | 317,3 | 293,3 | 290,2 | −27,1 |
| /sessao | 323,6 | 338,2 | 329,1 | +5,5 |
| /alunos | 316,2 | 326,9 | 323,2 | +7,0 |

O chunk raiz ficou menor que o da M-A (o /testar, que é quase só ele, caiu 3,3 KB). Rotas que seguem mais de 2 KB acima
da M-A, com o motivo:
- **/ (+2,7):** o leitor de texto livre saiu da raiz e foi para a landing, que o usa na demonstração da dieta
  (diet-demo.tsx, com o R3-5). Carregar o leitor sob demanda mexe na demonstração que o RM-17 (M-B) refaz.
- **/entrar (+6,5):** "Perfis neste aparelho" (R3-1) e "Restaurar cópia" com plano, validação e R3-13 (R3-6) são desta
  tela. Carregar a restauração só no toque quebraria restaurar sem sinal, porque o chunk sob demanda não está no
  aquecimento do service worker.
- **/sessao (+5,5):** "Senti dor", aviso de pausa, "Corrigir minutos" e o envio ao personal no resumo (R3-3, R3-4, R3-7),
  com link-client e link-identity.
- **/alunos (+7,0):** o lembrete de cópia (backup-reminder) importa `makeBackup` de transfer-client, que traz a
  restauração. Tirar isso exige mudar o import do lembrete, e os testes dele simulam transfer-client. Também dá para
  carregar só no toque, mas aí a cópia não sai sem sinal. Fica para o RM-10 da M-B.


## 2026-11-28 — Rodada 3, QA final: correção das duas falhas (só no kit de medição)

**Estado.** O QA final não achou defeito do app. As duas falhas eram do kit de medição, e só o kit mudou: nada em `src`,
`public` ou `next.config.ts`. `npx tsc --noEmit` limpo; `npx vitest run` com 105 arquivos e 2.361 testes verdes;
`npm run build` sem erro (com `.env.production.local` só durante o build, token FICTÍCIO do PostHog, apagado depois),
BUILD_ID `_kfb540w_GH9XDDyE-XUt`. O servidor da porta 3572 foi religado com esse build (grupo em `rodada3/server.pid`). O
log do servidor do QA, com as 270 tentativas de proxy, foi guardado em `rodada3/server-3572.qa-final.log`. Sem commit
nem deploy.

**Falha 1: o `e2e/questionario.js` deixava a medição de uso chegar ao servidor.**
- Conferida antes de mexer. Rodei o roteiro original atrás de um proxy de diagnóstico que responde ele mesmo a
  `/ingest/**`. Chegaram 68 `POST /ingest/e/?compression=base64`, todos `no-cors`, `text/plain` e com o user agent padrão:
  são os `navigator.sendBeacon` do pagehide (o lote pendente e a fila de nova tentativa do posthog-js), que saem pelo
  processo do navegador, fora do `context.route`.
- **Desvio da correção sugerida pelo QA.** Trocar o beacon por um fetch comum para a mesma URL não basta. Com uma marca
  na URL, 29 desses fetches ainda chegaram ao proxy numa execução inteira, sempre no pagehide e com o user agent padrão.
  Por isso o beacon vira um fetch comum para `http://127.0.0.1:9` (porta fechada, mesma máquina), com o mesmo caminho.
  Se o route vê o pedido, guarda o corpo e aborta. Se não vê, a conexão é recusada ali mesmo. Depois da troca: 0 pedidos
  no proxy de diagnóstico e 0 tentativas de proxy no log do 3572 (execução do `run-e2e.sh r3-corr`, 27/27 passos).
- **Limite, que já existia antes.** O corpo do beacon do pagehide não entra na checagem de privacidade. O Playwright não
  entrega nada do documento que está saindo: testei route, `exposeBinding` e `console`. Os mesmos tipos de evento chegam
  pelos envios normais, que o route lê (132 eventos reais por execução), e o filtro do app é testado em
  `analytics.allowlist.test.ts`.
- Mesma troca no `rodada3/e2e/estudo2.js`, que também usava o fetch para a mesma URL. O `ONLY=qa15` passou 11/11, com os
  8 eventos lidos e 0 tentativas de proxy.
- **Ajustes no mesmo roteiro (desvios declarados, só no roteiro).**
  - A checagem de privacidade agora lê corpo em base64 puro, o formato do beacon. Antes ela o lia como texto cru.
  - A checagem também ignora "anos" que aparecem dentro de uuid ou carimbo de tempo. Era falso positivo intermitente: "2010"
    na base M-A (`out/ma2`), "1980" e "1950" no diagnóstico do QA, "1992" na minha reprodução. Esses casos vão para as
    notas com o trecho. Na execução final ficaram 2 descartes, ambos "2015" dentro do uuid de um evento `$set`.
  - O aviso "chegada do ?enviada=1 sem a barra de envio" era falso negativo intermitente, também na base M-A. A barra é
    sticky e vem depois da lista de exercícios no DOM, e o texto do main era cortado em 1.500 caracteres. A captura da
    minha reprodução mostra a barra na tela. Agora o roteiro espera o texto e lê o main inteiro.

**Falha 2: o `aluno-liefi.js` esperava um alvo que o R3-8 tirou do Hoje.**
- Conferida: com o treino de hoje registrado, o Hoje mostra "Começar o treino A agora" só dentro de "Ver o próximo
  treino", que vem fechado. Por isso o passo "Concluir → /hoje" estourava (">25000") nos 3 perfis.
- O alvo passa a ser `^Começar treino|^Enviar treino para |^Enviar \d+ treinos para |^Enviar \d+ de \d+ treinos`. São os
  rótulos de `rotuloDoEnvio` em delivery.ts. O resumo da sessão diz "Enviar para …" e não casa com eles. "Começar
  treino" continua no alvo para medir builds anteriores ao R3-8.
- Rodada `r3-corr`: médio 176 ms, lie-fi 2.243 ms, offline 350 ms (M-A: 144, 2.268 e 394). Com o passo destravado, os
  menus Treinos e Evolução no lie-fi medem a navegação de verdade (2.232 e 2.300 ms; M-A 2.292 e 2.300).

**QA final (registro).** O QA acrescentou o cenário de rollback do R3-2, porque o build anterior já estava servido.
Também usou uma vez `pkill -P <pid>`, que a regra proíbe, só nos próprios processos `tail` e `grep`, e registrou isso. A
pasta `rodada3/qa/build-ma` pode ser apagada quando o rollback não precisar mais de reteste.

## 2026-11-28 — Rodada 3, fechamento: feito, parcial, adiado e o que vai para a M-B

**Estado, conferido no fechamento.**
- Árvore: HEAD `86cb6d3` (WIP) com 46 mudanças sem commit.
- Suíte inteira, rodada agora (28/11, 05:45 UTC): `npx tsc --noEmit` limpo; `npx vitest run` com 105 arquivos e 2.361
  testes verdes. Log em `rodada3/fechamento/vitest.json`.
- Build local de produção: BUILD_ID `_kfb540w_GH9XDDyE-XUt`. O `/api/versao` respondeu
  `{ sha: "local", at: "2026-11-28T05:15:56.804Z", protocolo: 1, copia: 2 }` com `no-store`. Nenhum arquivo de `src`,
  `public` ou `next.config.ts` é mais novo que esse build.
- O QA final (2ª passada) não achou defeito do app:
  - os 16 cenários do passo 6 deram 132/132 conferências;
  - os roteiros do kit e as cópias ajustadas, incluindo o leitor de tela, passaram;
  - as 14 metas de tempo ficaram no alvo, com a maior piora em +1,8% contra a M-A.
- Servidor da porta 3572 (grupo 16013) parado pelo grupo no fechamento. Nada sobrou: nem processo, nem porta ocupada,
  nem zumbi.
- Sem commit, push nem deploy.

**Feito: implementado e validado no build local de produção.**
- R3-1, R3-3, R3-4, R3-5, R3-7, R3-8, R3-10, R3-11, R3-12 (no navegador só na revisão), R3-13, R3-14, R3-15, R3-16 (só
  teste unitário), R3-17, R3-18, R3-19 e R3-20.
- Nenhum item chegou a "validado em preview": não existe Preview da Vercel desta árvore.
- A tabela item a item (modo afetado, teste, evidência, risco residual, status e a coluna "público" vazia) está em
  `rodada3/fechamento.md`.

**Parcial.**
- **R3-2:** o código e os itens 2 (cliente antigo) e 4 (rollback) do checklist foram feitos na máquina, com o build
  50b5d58 servido de verdade. Os itens 1 (SHA no alias) e 3 (registro de releases) dependem do deploy. Checklist com o
  rollback: `rodada3/checklist-release.md`.
- **R3-6 A.5:** o passo no aparelho do dono (Safari → app instalado) não foi feito, porque depende do aparelho. O
  resto do R3-6 está feito.
- **R3-9:** o texto está feito. Antes de publicar, três pendências do dono:
  - reconferir "Discard client IP data";
  - abrir o domínio do blog;
  - revisão jurídica, com controlador e contato.
- **R3-1:** o QA-05 (dois links na mesma aba) não foi retestado no navegador. O código é de antes da rodada; o QA-04
  foi retestado na revisão.

**Adiado.** O "Depois" da entrada de 27/11 continua igual. A rodada acrescenta, todos como decisão do dono:
- se a meta semanal conta sessões ou dias distintos;
- revisão profissional dos textos de dor (R3-7), do cuidado (R3-11) e do cardápio e da água (R3-12);
- reduzir o que o link da ficha leva (R3-17);
- "restaurar mesmo assim" a saúde omitida (R3-13).

**Para a M-B.** O "Vai para M-B" de 27/11 continua igual. A rodada acrescenta:
- **Peso:**
  - /alunos (+7,0 KB): tirar a restauração do lembrete de cópia (RM-10);
  - / (+2,7 KB): leitor de dieta sob demanda na demonstração (RM-17);
  - /entrar (+6,5 KB) e /sessao (+5,5 KB) ficam pelos motivos da correção da revisão.
- **Lente 6** com TalkBack, VoiceOver e tablet, reaproveitando `rodada3/e2e/leitor-de-tela.js`. A parte de foco do
  R3-20 já entrou nesta rodada.
- **Alvos menores que 44 px** que já existiam antes da rodada e a revisão listou:
  - perguntas da FAQ da landing (28 px de altura);
  - "Voltar ao início" (35 px) e "Demonstração do aluno/personal" (36 px), no /entrar.
  O − e + de 32 px seguem a entrada de 22/11.
- **Kit:** o `beta.js` original do kit (`mobile/m-verif/e2e`) ainda falha no passo "personal-recebe-os-treinos",
  porque o texto do relatório mudou por design. A cópia ajustada (`rodada3/e2e/beta.js`) dá 9/9. Trocar o seletor do
  kit antes de a M-B medir.

**Erratas do nosso handoff.** As 26 correções que procedem (14 inteiras e 12 em parte) estão em
`rodada3/errata-handoff.md`, no formato onde estava, o que dizia e o que passa a valer. O documento do handoff não foi
editado.

## 2026-11-28 — Caronas do estudo 3 antes de publicar a rodada 3 (C1–C5)

**Fonte e base.** `estudo3/adendo-estudo3.md`, seção "r3_correcao — Caronas opcionais" (C1 a C5), e os itens que ela
cita: R4-01 (a), R4-02 parte 2, R4-04 (a), R4-05 e R4-06 (a) com o reset do id (b), do qual a frase nova da política
depende. Evidência: `estudo3/triagem.md`, Bugs 1, 3, 4, 11, 12, 13 e 17. Base: HEAD `5f46dce` (rodada 3 fechada);
produção continua em `50b5d58`. Duas trilhas (A-sessao: C1 e C3; B-textos: C2, C4 e C5), três revisões (código e
testes; textos, saúde e privacidade; navegador a 360 px) e esta correção. Escopo fechado: TRANSFER_VERSION 1, nenhum
campo novo no link, nenhum evento novo, ALLOWED_PROPS igual, nenhuma página nova, nenhum import estático novo em
/abrir, /questionario, /receber, /entrar, app-context.tsx ou pwa.tsx. Sem commit, push nem deploy.

**C1 (R4-01 a): "Senti dor" marcado agora suspende a sugestão de carga.**
- Linha acima das séries, em exercício por repetições: "Subir para 42,5 kg: você fechou 12 reps em todas as séries."
  (e qualquer texto de carga: aumentar, manter, reduzir, retorno, faixa nova, primeira vez) → "Sem sugestão de carga
  hoje: você marcou dor neste exercício." Função pura `linhaDaSugestao` (session-flow.ts). A dor da última vez fica com
  o texto da R3-7. Desmarcar volta ao texto de antes. O aviso "Dor marcada neste exercício…" continua embaixo.
- Complemento da revisão (as três revisões, médio): as séries não feitas continuavam com a carga do aumento (42,5)
  ao lado de "Sem sugestão…", e um toque no ✓ gravava 42,5 e comemorava recorde no exercício com dor. Segui a R3-7
  ("campo de carga vazio") e o "Não fazer" da rodada 3 ("carga pré-preenchida com dor"). `marcarDorNoRascunho`
  (workout-draft.ts), chamado pelo "Senti dor" do treino, grava a marca e esvazia as séries não feitas que ainda têm a
  carga pré-preenchida (`initialLoad`, a mesma do início do treino). Desmarcar devolve essa carga às séries não feitas
  que continuam vazias. Série feita, carga digitada diferente e a sugestão do rascunho nunca mudam. Limites: uma carga
  digitada igual à pré-preenchida não se distingue dela e também fica vazia; uma série esvaziada à mão antes de marcar
  volta preenchida ao desmarcar. `marcarDor` sozinho, usado no resumo com o treino salvo, continua sem tocar nas séries.
- Medição: `carga_sugerida_editada` não é calculado para exercício com "Senti dor" marcado, como já acontecia com a
  dor da última vez (o tipo "dor" fica fora). Sem isso, o "editada" passaria a acompanhar a dor (dado de saúde
  derivado) e contaria como edição o que o app fez. A trilha A não condicionava o evento; o motivo mudou com o
  esvaziamento das séries. Nenhum evento nem propriedade nova.
- Desvio: o R4-01 pedia o PAIN_SUGGESTION_TEXT inteiro. Ficou o começo dele, sem "da última vez" (seria falso) e sem
  "Se a dor aparecer, pare…", porque a R3 travou "sem orientação nova" no momento de marcar. Fica para a revisão
  profissional se esse momento também deve dizer "pare este exercício e fale com…".

**C3 (R4-05): resumo parcial não diz "concluído".** `summaryHeadline` ganha `parcial` (obrigatório) =
`completude(cur).parcial`, a mesma regra do Hoje: abaixo de 50% das séries planejadas e nunca sem `plannedSets`.
- Parcial, local: "Treino concluído · salvo neste aparelho" → "Treino registrado (parcial) · salvo neste aparelho"
  ("celular" com personal de link). Nuvem e "Ver como aluno": "Treino concluído" → "Treino registrado (parcial)".
- Título: "Treino na conta." → "Parte do treino na conta." (`summaryTitle`). "Dia de recorde." vence.
- 12 de 24 continua "Treino concluído". Sem botão "Continuar" (Não fazer).
- Leitura do aceite "nuvem e Ver como aluno mantêm a regra atual": continuam sem "salvo neste", mas não dizem
  "concluído" num parcial, o que contradiria o "1 de 24 séries" da mesma tela.

**C2 (R4-04 a): sem "ainda não registrou" no modo local.**
- Página do aluno real: "{primeiro} ainda não registrou treino. Toque em “Ver como aluno” para registrar um e ver como
  fica." → "Nenhum treino recebido de {primeiro} ainda. Os treinos aparecem aqui quando você abrir o link que
  {primeiro} mandar."
- Aluno de exemplo (`ehExemplo`): → "Nenhum treino de {primeiro} ainda. Toque em “Ver como aluno” para registrar um e
  ver como fica." A dica de "Ver como aluno" fica só para ele: um treino de teste no aluno real contaria como recebido.
- Histórico do personal: "Este aluno ainda não registrou treinos." → "Nenhum treino recebido deste aluno ainda."; no
  aluno de exemplo, "Nenhum treino deste aluno ainda.".
- Nuvem e Histórico de quem treina: iguais. `evolution-view.tsx` não mudou: o ramo `!editable` nunca aparece.
- Desvios (revisões, baixos): o texto da spec ("Quando {primeiro} mandar pelo WhatsApp, os treinos aparecem aqui.")
  prometia que os treinos aparecem sozinhos; no modo local eles entram quando o personal abre o link, e o aluno pode
  mandar por qualquer app. O Histórico do aluno de exemplo dizia "recebido", e ele nunca manda treino. Os dois textos
  novos ocupam 3 linhas a 360 px, como antes, de "Ana" a "Maria Eduarda" (medido).

**C4 (R4-06 a+b): medição pseudônima, dita assim.**
- Política: "…e, sem conta, os registros são anônimos." → "…e, sem conta, os registros não levam seu nome, e-mail ou
  telefone; usam um código aleatório deste navegador, que muda quando você apaga os dados do app." A frase do IP não
  mudou. Data "Atualizado em 27/11/2026" → "28/11/2026", porque a página mudou de conteúdo (Termos continuam 27/11).
- Conta, "Ambiente de teste" e "Versão beta" (as três revisões, médio: o app se contradizia logo acima do botão de
  apagar): "Para melhorar o app, registramos de forma anônima quais telas e recursos são usados e os erros que
  acontecem." → "Para melhorar o app, registramos quais telas e recursos são usados e os erros que acontecem, com um
  código aleatório deste navegador." A frase seguinte ficou igual. Ocupa 5 linhas a 360 px (eram 4). Um teste falha se
  aparecer "anônim" em src/app fora de "aba anônima".
- Reset do id de medição (R4-06 b): `wipeDevice`, usado por "Apagar dados deste aparelho" e por "Apagar tudo e
  recomeçar", chama `resetIdentity({ aparelho: true })` depois do wipe e antes do recarregamento. Com o SDK carregado,
  `reset(true)`: o `reset()` do posthog-js 1.453.2 troca o distinct_id e mantém o `$device_id`, que vai em todo evento.
  Sempre, mesmo sem SDK ou sem token, as chaves `ph_*` e `__ph_opt_in_out_*` saem do localStorage e do sessionStorage
  na hora, porque o reset da fila em memória se perderia no recarregamento. A saída da conta na nuvem continua com
  `reset()`. Medido na revisão no navegador (build local, /ingest respondido na máquina): distinct_id e `$device_id`
  novos com o SDK carregado, com o toque a 314 ms (sem SDK) e no "Apagar tudo e recomeçar" do /testar. Com o SDK
  carregado, a página antiga regrava `ph_*_posthog` ao sair, já com o código novo.
- Desvio: o aceite dizia `reset()` uma vez; ficou `reset(true)` por causa do `$device_id`. Efeito na medição: quem
  recomeça o teste passa a contar como código novo; o `workspace_reset` ainda sai com o código antigo.

**C5 (R4-02 parte 2): texto de cota que aponta uma saída que existe.**
- TEXTO_COTA_LOCAL: "Não coube neste aparelho. Nada foi alterado. Libere espaço e tente de novo." → "Acabou o espaço
  do app no navegador (fotos e memória do celular não contam). Nada foi alterado. Apague o que não usa mais."
- A trilha B escreveu "(não é a memória do celular)". A revisão de textos acrescentou as fotos (baixo, barato, perda
  irreversível): elas ficam no IndexedDB, fora desta cota, e fora da cópia de segurança; apagar uma não libera nada e
  ela não volta.
- A saída é genérica porque o texto é um só para personal e aluno: o personal não exclui treino recebido e o aluno não
  tem alunos. Excluir treino e remover aluno liberam o espaço (teste com teto de armazenamento).
- 4 linhas no Alert (270 e 262 px) e 5 no diálogo de restaurar (236 px), medidos com a Archivo. Com as três partes
  não cabe em 2. Sem "tente de novo": em /receber o botão de registrar continua lá; no restaurar, tentar de novo é
  restaurar o mesmo arquivo. O texto citado na entrada de 27/11 ("Texto único de cota no modo local") fica como
  histórico; vale este.

**Achados da revisão que não mudaram nada, com motivo.**
- `write()` mostra o texto de cota para qualquer falha de gravação, inclusive armazenamento bloqueado. Já existia;
  trocar exige um texto genérico novo e mexe em quem reconhece o DataError "limit" (`comFotoDoArmazenamento`,
  transfer-client). Vai para a R4-02 ou R4-03.
- Restaurar a cópia num aparelho vazio com cota menor: "Apague o que não usa mais" não tem o que apagar. O texto antigo
  tinha o mesmo problema. Vai para a R4-02 (medidor) e o M3-2 (teto real).
- Na nuvem, "Treino registrado (parcial)" diz "registrado" com a sessão talvez só na fila offline. Impacto zero com a
  nuvem desligada; entra nos textos do gate da nuvem (G3-8).
- "usam um código aleatório" é o texto exato do R4-06 (a); a alternativa "ficam ligados a" não muda o sentido. Fica.
- Comentários com "anônimo" em app-context.tsx e questionario-base.ts usam o vocabulário do PostHog, não são texto de
  tela; app-context fica sem mexer nesta carona. O comentário de backup-restore.tsx com o texto antigo da cota foi
  atualizado.
- A pendência da trilha B sobre hoje/page.tsx ("Seu personal ainda não enviou a ficha") é falso positivo: é o ramo da
  nuvem; o modo local já diz "Nenhuma ficha de {personal} neste celular ainda".
- engine.test.ts estourou 5 s em rodadas da revisão (máquina carregada; já acontecia em 23/11). Nesta correção a suíte
  passou inteira no tempo padrão.
- O avanço automático que fecha em cerca de 600 ms um exercício aberto à mão depois do ✓ da última série é anterior às
  caronas. Vai para a rodada 4.

**Fica para a rodada 4.** R4-01 (b), o link "Falar com {primeiro}"; R4-02 partes 1 e 3, medidor e avisos de espaço;
R4-04 (b), `registradoPor`; R4-06 (c) `app_build` e `acompanhado`, (d) `treinos_send_confirmed` e (e) faixas de dias. E
a revisão profissional do momento de marcar dor.

**Para o QA (fora do app).** Roteiros com texto antigo, a ajustar antes de rodar: `rodada3/e2e/estudo2.js:816`;
`rodada3/revisao/identidade/restaurar.js:44` e `:137`, `cota.js:26`, `cota-links.js:19` e `:36` (regex nova:
`/Acabou o espaço do app no navegador .*Nada foi alterado/`); `integ/smoke.js:215-217` e `s4/verify.js:71` e `:122` (o
treino de 1 série agora diz "Treino registrado (parcial) · …"). No QA-12 do estudo2.js, conferir também "Parte do
treino na conta.". No C1, conferir que as séries não feitas ficam vazias ao marcar "Senti dor" e voltam ao desmarcar.

**Testes.** Novos: session-flow.caronas.test.ts (30), history-view.c2.test.ts (8), privacidade.c4.test.ts (4),
analytics.apagar.test.ts (5), conta-apagar.c4.test.ts (4) e local.cota.c5.test.ts (6). Alterados: session-flow.test.ts
(`summaryHeadline` com `parcial`), local.foto.test.ts (texto da cota) e site.r3-9.test.ts (data da política). Nenhum
teste apagado ou afrouxado. `npx tsc --noEmit` limpo; `npx vitest run` com 111 arquivos e 2.418 testes.

## 2026-11-28 — Rodada M, fase M-B: o celular na academia e o aparelho do personal

Itens RM-06 a RM-25 da spec da Rodada M (fase M-B), re-escopados sobre o cb53a90 (`M/mb/escopo.md`), com os acréscimos
da rodada 3 ("Vai para M-B" de 27/11 e "Para a M-B" de 28/11) e das caronas (M3-1 a M3-3). Feito numa Fundação, em
quatro trilhas (B1 peso sob demanda, B2 personal e base visual, B3 aluno na academia e primeiro acesso, B4 navegação,
rotas e SW) e na costura da integração. Nenhuma dependência nova; a API do analytics.ts não mudou; nenhum evento nem
propriedade nova (o conjunto de `track(` e de `reportError(` é o mesmo do cb53a90, conferido arquivo a arquivo).
TRANSFER_VERSION 1, BACKUP_VERSION 2 e VERSION "v5" do SW mantidos. Sem commit nem deploy nesta entrada.

Convenção: MEDIDO = número de script citado, com a base (cb53a90, build `zV0UGuVWJ-4pcnR8BP6p_`, porta 3570) e a M-B
depois da correção da revisão adversarial (build final `esqKrI819unGzq_G4kSDK`, porta 3571; os tempos em pares foram
medidos no `II7t6R1TvNEK70X5phCK2`, o mesmo código menos duas classes de CSS, com o peso de cada rota idêntico) no mesmo computador, Android médio emulado (CPU 4×, 1,6 Mbps, 150 ms) e pares
intercalados base/M-B nos tempos; ESTIMADO = conta ou leitura de código; HIPÓTESE = precisa de aparelho real. M = a pasta
`mobile` do scratchpad da sessão (kit `M/m-verif`, cópias em `M/mb/verif` e `M/mb/e2e-mb`, todas com a guarda
`M/mb/kit/guarda.js`).

### O que mudou

- **Peso sob demanda (Fundação + B1 + integração).** Saíram da raiz de todas as telas a tabela de exercícios, o gerador,
  a tabela de alimentos e o exemplo: `format.ts` sem import (o `fmtScheme` foi para `format-scheme.ts`), `completedSets`
  em `sets.ts` e `weekStart` em `ids.ts` (RM-10.2), o CSV fora do `export.ts` (RM-10.3), `normalize` em `texto.ts`
  (RM-10.4b) e `GROUP_LABEL` em `grupos.ts`; o registro dos exercícios e alimentos próprios em `custom-registry.ts` e o
  exemplo por `import()` (RM-10.5); colar link e restaurar cópia sob demanda (RM-11a); o modo junto do personal no
  questionário sob demanda, com pré-carga (RM-12); zod/mini no `transfer.ts` e no `questionario-link.ts` (RM-11b); a
  sessão, o Histórico e o history-view importam de `send-to-coach` (RM-21).
- **Personal (B2).** "Gerar ficha" numa barra fixa com o erro dentro dela (RM-07); Enter no Nome vai ao WhatsApp
  (RM-18); diálogo com rolagem contida, foco no campo marcado e foco de volta a quem abriu (RM-15); boas-vindas com
  coluna de texto larga (RM-23 E4); Select denso no editor (RM-22).
- **Base visual (B2).** Alvos de 44 px na página inicial e campo da demonstração com 16 px (RM-17); animações paradas com
  movimento reduzido (RM-14); a fonte Archivo instanciada (latin de 51,1 KB no lugar do arquivo de 88 KB; RM-24).
- **Aluno na academia e primeiro acesso (B3).** "Começar treino" antes dos avisos no Hoje (RM-06); barra de descanso numa
  linha em retrato (RM-20); "102,5" inteiro com letra grande (RM-19); /entrar e /testar com texto no HTML do servidor
  (RM-08); /abrir sempre do topo (RM-16); logo do /entrar com 44 px (RM-17).
- **Navegação, rotas e SW (B4).** O app instalado abre por `/inicio` (RM-09); área segura nas laterais (RM-25); as telas
  por id passam a cascas estáticas que abrem sem sinal (`/alunos/ver?id=`, `/alunos/ver/ficha?id=&pid=`,
  `/treinos/ver?id=`; RM-13); nome do aluno sem palavra partida a 320 px (RM-23 E5).

### Decisões e desvios (com o motivo)

- **RM-26 fica fora.** A condição da spec ("M-A estável ≥ 1 semana") não vale: a M-A está no ar desde 27/11. O /hoje já
  passa a meta (r3-qa2: 1,01 s no Android médio + SW contra 1,3 s; 0,69 s no sinal fraco contra 1,6 s), e cada deploy
  reaqueceria todos os aparelhos durante o beta. Reavaliar depois do piloto.
- **E2-a11y-orientacao fica fora (custo contra o WCAG 1.3.4).** Tirar o `orientation` do manifest só vale no Android (o
  iOS ignora e já gira o app instalado). O custo é concreto: deitado no banco, o celular gira sem querer e a sessão fica em
  paisagem com ~142 px úteis no descanso (MEDIDO: rodapé de 146 px em 740×360, igual na base e na M-B). No navegador a
  paisagem já funciona. O WCAG 1.3.4 pede que o conteúdo não fique preso a uma orientação; o app instalado no Android
  fica, por decisão de uso. Reabrir com o passo 9 do roteiro do dono (tablet, em pé e deitado).
- **Regra de grafo da M-B** (substitui a da spec §2.1, que a rodada 3 tornou inalcançável): o `transfer.ts` usa
  `volumeDaSessao` e o relógio do treino (R3-6 B, R3-4), então /abrir e /receber ficam com a tabela de exercícios.
  Regra: posthog e supabase em nenhuma rota; /entrar e /questionario do aluno sem generator, foods, demo e exercises;
  /entrar sem zod; /questionario só com zod/mini; /abrir sem generator, foods e demo; /receber sem foods e demo; / e
  /testar sem generator e demo; /testar também sem exercises e foods. Conferida nos marcadores do build final (tabela).
  Ela substitui também o aceite literal do RM-10.5 no re-escopo ("/ sem foods"): a página inicial fica com `foods` e
  o leitor da demonstração da dieta, que é o que ela mostra; o corte vale para /testar, /entrar e /abrir (QA final, D1).
- **Metas de peso da M-B, com a conta** (spec → M-B): / 200 → 205 (+2,7 do leitor da demonstração da dieta, R3);
  /entrar 170 → 180 (+6,5 da R3: perfis e plano de restauração); /abrir 200 → 215 (a variante da spec mais exercises e
  progression que o transfer.ts exige, ~+15 ESTIMADO); /questionario 220 → 228; /receber 260 → 263; /testar 165 → 168
  (a variante da spec aplicada a hoje); /hoje 265 → 275 (+8,6 dos cards R3-8 e R3-3); /sessao 250 → 262; /alunos 300 →
  307 (+7,0 do lembrete de cópia, R3). Todas fecharam no build final; nenhuma rota precisa de explicação de excesso.
- **RM-10.4 (sent-keys) caiu; entrou o RM-10.4b.** O `export.ts` já só importava tipos. O `normalize` (texto.ts) e o
  `GROUP_LABEL` (grupos.ts) saíram de exercises.ts: o Turbopack não poda exportação dentro do módulo, e a página inicial
  levava a tabela inteira por eles (o seletor de sistemas e a demonstração da dieta). exercises.ts reexporta os dois.
  O `fmtScheme` foi para format-scheme.ts sem reexportação no format.ts (reexportar traria exercises de volta à raiz).
- **Módulos leves tirados do motor na integração (desvios, fora de qualquer trilha), todos com reexportação no módulo de
  origem, sem mudar uma linha de regra:**
  - `volume.ts` (`isAssisted`, `volumeElegivel`, `volumeDaSessao`, de progression.ts): o transfer.ts e o /receber importam
    dele e de sets.ts. Com o progression inteiro, /abrir e /receber ficavam acima da meta (MEDIDO no 1º build: 216,5 e
    266,8 KB).
  - `duracao.ts`, `tecnicas.ts` e `metas-nutricao.ts` (duração do treino, rótulo das técnicas, metas e totais da dieta, de
    generator.ts e nutrition-base.ts): com o corte da raiz, o toque em "Salvar no meu celular" passou a baixar o gerador
    na hora, porque o Hoje e a sessão o levavam só por esses itens (MEDIDO no 2º build: conversão 1,17 s contra 1,04 na
    base, +12%). Com eles, /hoje 274,8 → 262,8 KB e /sessao 260,9 → 248,0 KB.
  - `rotulos.ts` (`GOAL_LABEL`, `LEVEL_LABEL`), `limitacoes.ts` (as regras de limitação e `analyzeLimitations`, de
    generator.ts) e `boas-vindas.ts` (`welcomeRequested`, de entry-points.ts): a lista de alunos e o /receber levavam o
    gerador inteiro só por rótulos, pelas regras de limitação do questionário do personal (anamnese-ficha.ts) e pelo
    parâmetro de boas-vindas. MEDIDO no 3º → 4º build: /alunos 307,8 → 300,6 KB (estava 0,8 KB acima da meta) e /receber
    262,6 → 255,9 KB. As impressões digitais do gerador (generator.test.ts) não mudaram.
  - `perfis-neste-aparelho.ts` (costura do RM-11a): `perfisNesteAparelho`, `criadoresNesteAparelho` e `PerfilDeEntrada`
    saíram de link-client.ts, que importa o transfer.ts de forma estática; o link-client reexporta. Sem isso o /entrar
    continuava com zod, progression e exercises.
  - `barra-fixa.ts` (B1): o hook da barra fixa sem o hooks.ts; o hooks.ts reexporta (dedupe da costura).
  - `lib/data/demo-ids.ts` (correção da revisão): os ids e a dica de nome e CREF do personal de exemplo, sem import de
    valor; demo.ts reexporta. O editor de ficha, a dieta e o relatório levavam o exemplo inteiro (gerador, tabelas) só
    pela dica, às telas do aluno e às cascas do CORE.
- **/testar com o exemplo antecipado (integração).** O exemplo sob demanda (RM-10.5) custou tempo no caminho do personal
  que testa: /testar até a lista do /alunos pronta ficou 7–12% mais lento que a base (MEDIDO nos builds 3 e 4, pares
  intercalados), no limite da guarda de 10%. O /testar passou a chamar `carregarExemplo()` quando o arquivo da página
  roda (junto com a hidratação), pelo mesmo `import()` do app-context; a falha antecipada é engolida e quem mostra a
  mensagem honesta continua sendo o startTester. MEDIDO depois da correção: −2% e +4% contra a base (pares intercalados),
  dentro da guarda. Limite da medida de peso (achado 3 da lente de peso): os 167,3 KB do /testar são só os scripts do
  HTML; o exemplo (~45 KB) começa a baixar logo depois, e por bytes o /testar efetivo fica perto da base (211,7 KB). O
  static-size não conta `import()` disparado ao avaliar o módulo.
- **rotas.ts.** Todo link por id passa por ele (o grep de `/alunos/${` e `/treinos/${` em src só acha rotas.ts). Sempre
  `encodeURIComponent` (os links que não codificavam passam a codificar; os ids do app não mudam). `Busca` aceita
  `URLSearchParams` para limpar o endereço sem mudar o resto. `ProgramList.basePath` virou `hrefFicha`. Dois modos,
  `MODO_DAS_ROTAS = "casca"`: a regra de corte do RM-13 é trocar para "caminho" (e a linha do rotas.test que fixa o modo).
- **/inicio e as cascas não são página nova.** O /inicio é a porta do app instalado: só decide o destino
  (`destinoInicial`), nunca aparece (só o esqueleto, sem texto), sai do histórico por `location.replace`, tem noindex e
  está no disallow do robots.txt. As cascas são as mesmas telas do aluno, da ficha e do modelo num endereço sem o id no
  caminho; as rotas `[id]` continuam como invólucros (links, histórico e roteiros antigos abrem: MEDIDO).
- **start_url `/inicio` com o `id` "/" mantido** (mudar o id criaria outro app instalado). O WebAPK atualiza o start_url
  com atraso e o iOS nunca: por isso a primeira decisão do painel depois de um carregamento completo também é
  `location.replace` (o SW serve a tela certa da cópia). A flag de módulo é consumida na primeira decisão com `ready`,
  haja desvio ou não: senão o "voltar ao painel" depois do "ver como aluno" viraria recarga. A troca de visão dentro do
  app continua com os 900 ms.
- **VERSION "v5" mantida com o CORE de 18 telas** (+ `/inicio`, `/alunos/ver`, `/alunos/ver/ficha`, `/treinos/ver`; o
  `/hoje` continua o primeiro). O formato dos caches não mudou. O aparelho com as 14 de antes acha telas faltando e
  baixa as 18 uma vez no próximo aquecimento (teste do aquecimento e cenário de deploy abaixo). Correção da revisão: no
  `activate`, faltando tela do CORE, o SW apaga a marca do aquecimento, e o app deixa de travar 6 h (o próximo gatilho
  aquece); casca sem cópia e sem rede vai (302) para a cópia do endereço antigo (`/alunos/<id>`, `/alunos/<id>/ficha/<pid>`,
  `/treinos/<id>`) quando o aparelho tem; o `/inicio` sem cópia e sem rede responde 302 para o `/hoje` guardado. Fica
  uma vez por aparelho, só neste deploy: a primeira abertura do `/inicio` com sinal fraco, antes de qualquer aquecimento,
  espera a rede (MEDIDO, 3 s por pedido: 6,6 s contra 3,4 s abrindo em /hoje; depois, 1,0 s).
- **Pré-carga e trim do SW (B1).** A restauração e a validação do "Colar aqui" (todo papel, visitante incluído: é quem
  restaura num celular novo) e o modo junto do personal são pedidos depois do aquecimento, em ocioso, nunca sem rede, com
  economia de dados ou em 2g, uma vez por papel em cada carregamento (ignora só a trava das 6 h; correção da revisão:
  antes era uma vez por carregamento, e quem chegava sem perfil e virava personal na mesma página nunca recebia o junto;
  o pwa.tsx confere o papel a cada navegação até o personal ser pré-carregado). O modo junto também pede os seus módulos
  ao abrir, com rede, em ocioso. Os chunks de `import()` entram em sr-assets pelo `asset()` e são
  os primeiros que o trim apaga (nenhum HTML de sr-pages os cita); a pré-carga os refaz a cada abertura com rede. Risco
  aceito: entre um trim e a próxima abertura com rede, restaurar ou concluir o modo junto sem sinal cai na mensagem
  honesta. Todos os `import()` desses módulos moram em precarga.ts, para a pré-carga e o uso pedirem os mesmos arquivos
  (MEDIDO: depois da visita, restaurar sem rede chega ao painel com 0 script falhando).
- **Mensagens honestas sem rede (texto do app):** demonstração e /testar ("O exemplo precisa de internet na primeira
  vez. Conecte e tente de novo."; no /testar, "Tentar de novo" tenta na própria tela, porque recarregar sem rede abriria
  a página offline do SW, sem o botão); restaurar ("Para restaurar sem internet, abra esta tela uma vez com internet.");
  modo junto ("Suas respostas estão guardadas neste rascunho. Toque em salvar de novo quando a internet voltar."; o texto
  anterior, "abra Alunos uma vez com internet", não se cumpria). Só `navigator.onLine === false` é "sem rede"
  (falha-de-carga.ts): com a rede ligada (sinal que caiu, ou deploy novo com a cópia antiga da tela), o aviso pede para
  recarregar e vem com o botão "Recarregar" ("Não deu para baixar o exemplo. Toque em Recarregar e tente de novo.",
  "Não deu para carregar esta parte do app. Toque em Recarregar e tente de novo.", "Suas respostas estão guardadas neste
  rascunho. Toque em Recarregar e salve de novo."). Recusado: recarregar sozinho (perderia a tela e esconderia o motivo). O caso "sem rede" deixou de chamar `reportError` em restaurar e no junto (menos ruído, nenhum evento novo).
- **zod/mini (RM-11b):** conversão à mão; equivalência MEDIDA contra cópias clássicas fora do app (transfer: 45.000
  mutações de 15 bases; questionario-link: ~40.500 casos; 0 divergências). As mensagens do zod nunca aparecem na tela.
- **Fonte instanciada (RM-24): uma família, sem preload.** Duas faces "Archivo Variable" com descritores iguais (peso
  400–800, largura 100–118%); a latin (`/fonts/archivo-ptbr-v1.woff2`, 51,1 KB, cópia do arquivo instanciado já
  conferido) vem por último e vale na sobreposição; a latin-ext do fontsource só baixa sob demanda (e no aquecimento).
  unicode-range = o cmap real do arquivo. Nome com versão (-v1) e `Cache-Control: public, max-age=31536000, immutable`
  em `/fonts/*` (next.config.ts; o Next serve public/ com max-age=0; conferido por curl). Correção da revisão: a
  latin-ext (84 KB) saiu do aquecimento do SW; entra no cache quando uma tela a usa (`asset()` e "guardar-esta"). Risco
  aceito: sem rede, num aparelho que nunca mostrou Ł, ő, ș…, esses caracteres saem na fonte do sistema. Risco aceito: acentos
  combinantes em texto decomposto (NFD) caem na fonte do sistema; os teclados do iPhone e do Android produzem texto
  composto. `@fontsource-variable/archivo` continua no package.json (origem da latin-ext; o visual.mb.test lê o wdth.css).
- **Diálogo (RM-15):** `data-autofocus` marca o campo que recebe o foco (o `autoFocus` do React foca com o diálogo ainda
  fechado e não escreve o atributo); o foco de volta só age quando ficou perdido (o Chromium já devolve sozinho);
  coluna com teto `min(100dvh − 1,5rem, 75dvh + 4,5rem)` e só o corpo rolando, com `overscroll-contain` e `relative`
  (correção da revisão: com letra grande ou deitado, cabeçalho + corpo de 75dvh passavam do teto e o diálogo rolava junto;
  e um elemento absoluto do conteúdo transbordava o próprio diálogo), sem travar o html; `open:flex` (com `flex` fixo, o
  diálogo fechado apareceria). O foco de volta rola só o necessário se quem abriu saiu da tela. Marcados: Nome do aluno
  (os dois formulários), busca e nome no seletor de exercícios (menos na sessão: lá o foco fica no "Fechar", para o
  teclado não cobrir a lista na troca de aparelho; correção da revisão) e de alimentos, feedback do tester e, na
  integração, os minutos ativos da sessão. Filtros de grupo do seletor com 44 px no toque.
- **RM-07:** barra com fundo opaco no celular e só o botão no computador; o erro do formulário e o de salvar a prévia
  ficam dentro da barra, acima do botão (com o botão fixo, um aviso no fim da página ficaria fora da tela); o
  scroll-padding acompanha a barra. Correção da revisão: abaixo de lg a barra é `fixed` na janela, de ponta a ponta, com
  `<EspacoDaBarra />` no fim do fluxo (com `sticky` ela não subia além do topo do próprio bloco, e deitado ou a 320 px com
  131% o botão nascia atrás do menu); `max-lg:my-0` (a margem do formulário somava 20 px ao `bottom`); a faixa se prolonga
  por baixo do menu (sem a fresta onde as opções apareciam); com pouca altura a barra e o botão ficam mais baixos; no
  computador a faixa transparente não recebe o clique (`pointer-events`), só o botão e o aviso.
- **RM-20 a 320 px:** o ícone sai abaixo de sm e "Descanso" e "Depois: Série…" ficam só para o leitor de tela; com
  `flex-wrap` e `grow`, onde não cabe (277 px, raiz 131%) os botões descem para a segunda linha em vez de vazar.
- **RM-08:** no /entrar a moldura vai pronta no HTML e o miolo fica no Suspense com um esqueleto sem controle nenhum; no
  beta sem nuvem o esqueleto repetia o título, o texto e o aviso reais (até a correção, abaixo). O conteúdo aparece no FCP (~0,7 s), mas o LCP
  continua no fim da hidratação: o formulário troca o esqueleto por nós novos, e o aviso do formulário, já com a
  Archivo, tem área 5% maior que o do esqueleto pintado com a fonte reserva (MEDIDO pela sonda
  `M/mb/e2e-mb/lcp-probe-entrar.js`: 20.445 no FCP, 21.504 aos ~2,1 s). Não há o que cortar no JS do /entrar (164 KB
  são a raiz comum a todas as telas). Caminho para a rodada seguinte: o formulário sem Suspense (ler `?modo` e `?perfil`
  num efeito, como o /testar), para o HTML do servidor já ser o formulário; fica fora agora porque mexe no cadastro
  (digitação antes da hidratação). "Formulário pronto" é a medida de uso (load.js, rota entrar). Correção da revisão: o
  esqueleto não afirma título (só o aviso do beta como texto), porque "Comece agora" era errado para quem volta depois de
  "Sair" e para quem tem sessão aberta; no beta local o formulário só monta com os "Perfis neste aparelho" já lidos (antes
  a lista entrava por cima e empurrava o formulário, CLS 0,27); o `<main>` começa do topo abaixo de sm.
- **RM-16:** sempre `justify-start`, sem `sm:justify-center`. Correção da integração: esqueleto e conteúdo com `key`
  diferentes. Sem isso o React reaproveitava os nós do esqueleto e o navegador contava como deslocamento (MEDIDO no 1º
  build: CLS 0,0549 em todos os estados).
- **RM-22:** prop `dense` no Select (o `cx` só concatena e o px-3 do componente ganhava do px-2); grade com no máximo 3
  colunas e `col-span-full`. **RM-23 E4:** consulta de container de 20rem sobre o conteúdo do item (a 24rem o botão
  desceria também em 390 e 412). **RM-25:** o menu de baixo usa `env()` puro e não `px-safe`, para o retrato ficar
  idêntico. **RM-17:** `min-w-11` nos links do rodapé; o espaço do FAQ foi compensado para manter a altura.
- **Editor de ficha na casca (costura):** o aviso de uma vez (`enviada`, `salva`, `imprimir`) sai da URL sem apagar o
  `?id=&pid=`; a guarda de "não salvo" compara caminho e busca (duas fichas dividem o caminho na casca).
- **Prefetch (HIPÓTESE da B4 → MEDIDO):** /alunos com 20 alunos e sinal fraco dispara 3 prefetches de tela de aluno em
  20 s (base: 2). Sem `prefetch={false}`.
- **Medição de uso:** o id local do aluno (UUID aleatório, que já estava no caminho) passa para `?id=` no
  `$current_url`; o `$pathname` vira `/alunos/ver`, menos detalhado. Nada de `?k=` nem `#`. Dois efeitos registrados na
  revisão (sem evento nem propriedade nova): (1) o posthog-js manda $pageview só quando o caminho muda
  (`capture_pageview: "history_change"`), então na casca trocar de ficha ou de aluno sem passar por outra tela não gera
  $pageview (ex.: /alunos/ver/ficha?id=X&auto=1 → …&pid=P&enviada=1 perde a da ficha salva): funis de ficha contam
  `program_generated`, `program_assigned` e `program_saved`, não $pageview (recusado ligar a busca no $pageview: daria
  uma a cada troca de aba e a cada limpeza de parâmetro); (2) o desvio com recarga completa (/inicio e a primeira decisão
  do painel) apaga a $pageview da página de abertura (ela não vive o load + 3 s): o contrato da M-A ("/hoje → /entrar dá
  duas, na ordem") vira "uma $pageview por destino", e quem conta aberturas pelo ícone usa `$referrer` ∈ {`$direct`,
  `/inicio`}.
- **"Demonstração" com 36 px é falso positivo:** o tamanho sm é `h-9 pointer-coarse:h-11`; com toque (coarse) tem 44 px
  (MEDIDO: alvos-home-entrar com coarse lista 0 alvos abaixo de 44 px no /entrar, fora o input de arquivo invisível).
- **Itens que ficaram fora por decisão do re-escopo:** o leitor da dieta sob demanda na página inicial (gatilho: / acima
  de 205 KB; ficou em 197,2 depois da correção) e a separação do lembrete de cópia no /alunos (as metas fecharam sem ela).

### Kit de medição (fora do app)

- **Guarda v3** (`M/mb/kit/guarda.js`): o servidor da M-B do 1º build desta integração (18:46–19:57, antes da retomada)
  registrou 4 "Failed to proxy …/e?retry_count=1", isto é, 4 pedidos /ingest que escaparam da guarda v2 (nada saiu da
  máquina: o DNS externo não resolve. O proxy de diagnóstico não fica no caminho do servidor, porque o rewrite do Next
  ignora HTTPS_PROXY e resolve o DNS direto; o detector que vale é o "Failed to proxy" no log do servidor; QA final, D3). Hipótese: a fila de reenvio do PostHog
  enviada no pagehide, com a página fechando e o pedido interceptado liberado quando o alvo some. A v3 põe o bloqueio por
  CDP em toda página antes de fechar página, contexto ou navegador, e guarda também popups. Depois dela, 0 pedido /ingest
  chegou a qualquer servidor (logs com hora em `M/m-verif/server-mb-retomada.log` e `server-mb-base-retomada.log`).
- **Cópias marcadas [M-B]** dos roteiros que leem `/alunos/<id>` (extrator que aceita `/alunos/ver?id=`), do cls.js com
  os 4 estados do /abrir que faltavam (legado, solo, outro personal, "ver como"), do e2-grade, do e2-alt2 e do e9 (o e9
  mede também o editor e o retrato), do verify-flows (servidor já no ar) e um cenário de deploy
  (`M/mb/e2e-mb/estudo2-deploy-mb.car.js`: aparelho com o SW do cb53a90 e um treino em andamento recebe a M-B; e o
  rollback). Os originais não foram tocados.
- **Correção da revisão (kit, fora do app):** cópias novas em `M/mb/corretor` (driver, peso.sh, mb-markers-v3.js que lê as
  22 telas, core.js e as cópias dos roteiros dos revisores); ajustes marcados, com o original salvo em `*.antes-corretor`,
  em `M/mb/e2e-mb/pwa.js` e `kit/pwa.js` (CORE lido do sw.js), `kit/questionario.js` e `M/m-verif/junto-offline.js` (o
  junto sem sinal pode terminar na página do aluno), `costura-sem-rede-mb.js` (marcador "demo-aluna-3", `navigator.onLine`
  falso no caso A e o caso A2 com a rede ligada), `leitor-telas-novas-mb.js` (esqueleto do /entrar sem título) e
  `estudo2-deploy-mb.car.js` (24 s na primeira reabertura: as recargas de 6,5 s nunca davam o gatilho do aquecimento).
- **Execuções sobrepostas descartadas:** um agendador de pares extras disparou cedo no 4º build e rodou junto com o resto;
  as saídas foram para `M/m-verif/out/sobrepostos-mb4/` e não entram em número nenhum. Tudo que vale foi medido em série.
### Metas: base × M-B (MEDIDO depois da correção da revisão; tempos em pares intercalados, faixa das rodadas)

Peso em KB gzip-6 antes do load (static-size.js, build final) e grafo (marcadores em todas as 22 telas pré-renderizadas,
`M/mb/corretor/mb-markers-v3.js`, marcador do exemplo "demo-aluna-3"):

| Rota | Base | M-B | Meta | Passou? |
|---|---|---|---|---|
| / | 223,2 | 197,2 | ≤ 205 | sim |
| /entrar | 267,3 | 176,3 | ≤ 180 | sim |
| /abrir | 260,4 | 212,6 | ≤ 215 | sim |
| /questionario | 318,3 | 225,7 | ≤ 228 | sim |
| /receber | 297,2 | 257,5 | ≤ 263 | sim |
| /testar | 211,7 | 167,3 | ≤ 168 | sim (só o HTML; o exemplo baixa logo depois, ver /testar acima) |
| /hoje | 290,7 | 261,7 | ≤ 275 | sim |
| /sessao | 329,5 | 249,0 | ≤ 262 | sim |
| /alunos | 323,5 | 299,9 | ≤ 307 | sim |
| Regra de grafo | todas as rotas com exercícios, gerador, alimentos e exemplo; zod clássico em 7 | / alimentos e o leitor da dieta; /entrar, /testar e /inicio nada; /questionario só zod/mini; /abrir exercícios e zod/mini; /receber exercícios, questionário do personal e zod/mini; o exemplo em nenhuma das 22 telas (antes da correção: em /dieta, /evolucao e nas 3 cascas); nenhum posthog nem supabase | regra acima | sim |
| Aquecimento (soma dos arquivos citados pelo CORE) | 643,7 (14 telas) | 648,4 nas mesmas 14; 775,5 nas 18 (antes da correção: 748,1 e 865,7) | não citado | — |

Tempo (Android médio emulado; base 3570 × M-B; pares 1 e 2 no `II7t6R1TvNEK70X5phCK2`; o par 3, das metas que variaram
mais de 10% entre rodadas, no build final):

| Meta | Base | M-B | Alvo | Passou? |
|---|---|---|---|---|
| LCP /abrir | 2,43–2,48 s | 2,28–2,33 s (−6% nos dois pares) | ≤ 2,3 s | não, no limite (um par passa) |
| LCP /questionario | 2,81–2,91 s | 2,33–2,35 s | ≤ 2,5 s | sim |
| LCP /receber | 2,60–2,62 s | 2,42–2,49 s | ≤ 2,5 s | sim |
| /entrar FCP · LCP | 2,28–2,31 · 2,28–2,31 s | 0,70–0,71 · 2,06–2,08 s | ≤ 1,2 · ≤ 2,0 s | FCP sim; LCP não (no limite) |
| /testar FCP | 1,90–1,96 s | 0,69–0,70 s | ≤ 1,2 s | sim |
| LCP / | 0,84–0,88 s | 0,89–0,93 s | ≤ 1,0 s | sim |
| /testar até a lista do /alunos pronta | 3,59–3,63 s | 3,58–3,74 s (−2% e +4%) | ≤ base + 10% | sim |
| Conversão /abrir → "Começar treino" (com SW) | 1,03–1,10 s (3 pares) | 0,85–0,95 s | ≤ base + 10% | sim |
| Sinal fraco: série · menu · /hoje | 2,32–2,51 · 2,24–2,25 · 0,77–0,81 s | 2,33–2,39 · 2,20–2,25 · 0,72–0,73 s | ≤ base + 10% | sim |
| Android médio + SW /hoje | 1,05–1,27 s (3 pares) | 1,00–1,25 s | ≤ base + 10% | sim |
| INP da sessão (5 pares) | 96–152 ms | 104–144 ms | ≤ 200 ms | sim |
| INP do questionário (5 pares) | 232–464 ms (mediana 248) | 144–352 ms (mediana 248) | ≤ 200 ms | não, já na base: o pior evento é quase sempre o "digita ano", que cai na carga do SDK de medição de uso (tarefa longa a load + 3,8 s, igual nas duas; sonda `inp-sonda-mb.js`) |
| RM-09: /inicio como personal até a lista | — (404) | 0,86–0,98 s médio · 1,35–1,44 s sinal fraco | ≤ 1,5 · ≤ 4 s | sim |
| RM-09: /hoje como personal até a lista | 1,75–1,78 médio · 3,88–4,06 s sinal fraco | 0,95–1,14 · 1,41–1,52 s | ≤ base − 1 s | sinal fraco sim; médio não (−0,6 a −0,8 s) |
| RM-09: /hoje sem perfil até o /entrar pronto | 2,85–2,89 s | 1,86–1,93 s | ≤ 2,9 s | sim |
| RM-13: aluno nunca aberto | sinal fraco 11,5–12,0 s; sem sinal não abre | 2,34–2,49 s; sem sinal abre (0,48–0,65 s) | ≤ 4 s; abre | sim |
| RM-13: toque no aluno, Android médio | 0,59–0,67 s | 0,23–0,32 s | ≤ base | sim |
| RM-13: m05 sem sinal (A tocado antes, B nunca aberto, C aberto por navegação completa) | só C abre; toque em B com sinal fraco 11,7–11,8 s | A, B e C abrem; B com sinal fraco 2,28 s | abre | sim |
| Offline | 13/13; offline2 caso B falha; 14 de 14 do CORE | 13/13 + offline2 A, B e C; 18 de 18 do CORE (lista lida do cache) | 14/14; 18 de 18 | sim |
| Questionário reabre sem sinal · junto sem sinal · colar sem sinal | sim · ok · ok | sim · ok (vai à página do aluno com as respostas gravadas) · ok | sim | sim |
| CLS do /abrir (8 estados) | 0,091–0,235 | 0,0005 em todos | ≤ 0,05 | sim |
| CLS /entrar e ?modo=criar (320, 360, 360 a 131%) | 0,006–0,055 | 0,0005–0,001 | ≤ 0,05 | sim |
| CLS /entrar com "Perfis neste aparelho" | 0,23–0,27 | 0,0005–0,0009 | ≤ 0,05 (achado da revisão) | sim |

Informativo (MEDIDO, sem meta): conversão sem SW 0,76–0,79 → 0,79–0,91 s (3 pares, +3% a +16%; sem o SW, o toque em
"Salvar" baixa os arquivos do Hoje que antes vinham na raiz; abaixo da meta de 2,2 s). Bytes de verdade (antes da
correção → depois; base): 1º acesso por /abrir em 30 s 1.272,5 → 1.081,4 KB (1.031,7); visitante da página inicial em
30 s 1.346,2 → 1.132,2 KB (1.060,6), sem a latin-ext; /testar até a lista do /alunos 435,9 → 405,0 KB (373,2); /alunos →
página do aluno 259,5 KB (269,9); /abrir até "Salvar" 256,9 KB (284,9); "Salvar" até o /hoje 365,8 KB (362,5);
/hoje → /evolucao 14,9 KB (27,1). Prefetch de tela de aluno no /alunos com 20 alunos: 2 → 3.

Ergonomia (MEDIDO, cópias em `M/mb/verif` e `M/mb/corretor/rev`, build final): RM-06 "Começar treino" inteiro em 320×568,
360×612, 375×548, 277×569 e 360×740 com raiz 131%, aviso logo depois do cartão; com raiz 131% em alturas menores (botão a
570–643 px): 0 px visível em 360×612 e 320×568 e 9 px em 360×667 (base: 0 px nos três; registrado abaixo). RM-07 botão
inteiro no carregamento em 320, 360, 390 e 360 a 130% e, depois da correção, também em 667×375, 740×360, 844×390 com
recorte e 320×568 a 131% (antes: 0 px nesses quatro); deitado sobram 91–121 px de conteúdo no carregamento e 147–162 px
depois de rolar; erro de cota dentro da barra com role=alert; 0 controle tocável na fresta entre a faixa e o menu (antes:
27 de 41 rolagens em 360×740); no computador e no tablet deitado nenhuma opção sob a faixa deixa de receber o clique.
RM-14 1 valor por animação. RM-15 página de trás 400 → 400 (base 400 → 1418), foco no Nome e na busca do seletor do
editor, foco de volta no Esc e no "Fechar"; o `<dialog>` não rola mais além do corpo em nenhum caso medido (base: 96 px a
320×568 com 131%, 239 px em 740×360 com 131%, 12–19 px deitado); na troca de exercício da sessão o foco fica no "Fechar",
como na base (cabem 7 itens sem teclado; base 8, porque os filtros cresceram para 44 px). RM-17 0 alvos < 44 px e 0 campos
< 16 px em / e no /entrar (fora o input de arquivo invisível), sem rolagem horizontal a 320. RM-18 Enter no Nome não cria
nem navega e leva ao WhatsApp nos dois formulários. RM-19 "102,5" inteiro em 360, 390 e 412 com raiz 112,5% e 131%; −/+
em 360, 384 e 390. RM-20 rodapé no descanso 142 px em retrato (base 194), botões 52–53×44, 134–146 px úteis com teclado
(base 82–94), paisagem 146; a 131% o relógio fica sozinho numa linha, rodapé de 249 px (base 254), 1 px útil com teclado
(registrado abaixo). RM-22 0 cortes em 320, 360 e 390, 1 a 130% e em 277, 3 colunas em 360 e 412. RM-23 E4 coluna de
210 px a 320 e 250 a 360 (base 97 e 137); E5 nome de 40 caracteres em 3 linhas a 320 sem palavra partida, 4 a 130%.
RM-24 só `archivo-ptbr-v1.woff2` (51,1 KB) no primeiro acesso, sem preload, Ã Ç É na Archivo. RM-25 0 elementos sob o
recorte de 47 px no /alunos e no editor (base 12 e 18), menu de baixo igual em retrato.

Roteiros (MEDIDO, 3571, build final): kit e2e 60/63 nas cópias (beta 9/9, tester 9/10, tester2 4/7, tester3 7/7, pwa 4/4
com o CORE lido do sw.js, questionario 27/27; as 4 falhas de tester e tester2 são as mesmas da base, de textos que a
rodada 3 mudou de propósito); cópias da rodada 3 63/63 (beta, tester, tester2, pwa, leitor-de-tela 18/18,
restaurar-dois-contextos; numa rodada o leitor-de-tela deu 17/18 por uma corrida do próprio roteiro no laço do −15s, e
18/18 em duas repetições); caronas 9/9 cenários; estudo 2 das caronas 14 cenários PASS (r3-2 e o rollback pedem o build
50b5d58 servido, como antes); leitor de tela nas telas novas 34/34; costura sem rede 21/21 (17 + 4 do caso novo com a
rede ligada); verify-flows 6/6; cobertura do CORE 18/18. Cenário de deploy cb53a90 → M-B (aparelho aquecido pelo cb53a90
com um treino em andamento): as 18 telas do CORE no cache já na primeira reabertura de 24 s depois do deploy (antes da
correção: as 4 novas faltavam, pela trava de 6 h), rascunho intacto, o treino reabre com as 2 séries, nenhum chunk com
404 (6/6); o rollback 6/6. Roteiros dos revisores nas cópias: f1 (transição), f2 (os 3 caminhos do personal novo), f3
(deploy com 404), f5, gerar-alturas, gerar-fresta, fresta, barra-clique, cls-entrar, entrar-perfis-cls, troca-foco,
casca-sem-id, erro-sem-rede-foco, aluno-scan e personal-scan (números acima e na correção da revisão).

Privacidade (MEDIDO): o conjunto de `track(` e `reportError(` é o mesmo do cb53a90 (6 linhas mudadas, todas movidas ou
com a condição trocada); priv.js nos dois builds: mesmas chaves por cenário (a única diferença, `anamnese_opened` só na
base e `summary_viewed` só na M-B no p1, vem do Enter no Nome do RM-18), nenhum nome, WhatsApp, carga, "Senti dor",
texto digitado, `#d=` ou `k=` nos corpos, 0 chave ph_ no questionário, nenhum host de fora. O id local do aluno aparece no
`$current_url` nos dois (antes no caminho, agora em `?id=`). Kit: 5 pedidos /ingest chegaram ao servidor local da M-B às
03:48:05, durante o roteiro questionario.js do kit e2e (POST /ingest/e?retry_count=1), apesar da guarda v3; nada saiu da
máquina (o DNS externo não resolve: "getaddrinfo ENOTFOUND us.i.posthog.com"). HIPÓTESE: fila de reenvio do PostHog
enviada com `keepalive` na troca de página, fora do route e do bloqueio por CDP. Nas outras execuções (todas as demais
desta correção e as da integração), 0.

### Correção da revisão adversarial (6 lentes)

Cada achado foi conferido no código antes de mexer. Roteiros dos revisores rodados de novo a partir de cópias em
`M/mb/corretor/rev` (os originais em `M/mb/rev` ficaram intocados).

**Corrigidos**

- **Offline 1 (média): depois do deploy, aluno guardado pelo endereço antigo deixava de abrir sem sinal.** No `activate`
  do SW, faltando tela do CORE, a marca do aquecimento sai (o app deixa de travar 6 h); casca sem cópia e sem rede vai
  (302) para a cópia do endereço antigo, se existir. MEDIDO (f1-transicao): aparelho aquecido no cb53a90 → M-B, sem
  sinal, partida a frio, o aluno guardado como /alunos/<id> abre ("Beatriz Lima") e o nunca aberto também ("Juliana
  Prado"); antes da correção, página offline nos dois. O 302 cobre o caso em que o aquecimento ainda não rodou (vitest).
- **Offline 2 (média): personal novo não salvava sem sinal o questionário junto.** Módulos do junto pedidos ao abrir
  (com rede, ocioso); pré-carga por papel; texto que se cumpre. MEDIDO (f2-precarga-papel): os 3 caminhos (página inicial
  → /entrar 8 s; /entrar direto em menos e em mais de 20 s) salvam sem sinal e chegam à página do aluno com as respostas
  gravadas (antes: o aviso de sem rede e 4 arquivos com 404 em dois deles; a base salvava nos três).
- **Offline 3 (baixa): com rede, a falha de um `import()` dizia "precisa de internet".** Texto de recarregar com o botão
  "Recarregar" (exemplo, restaurar, junto). MEDIDO (f3-deploy-import, emulação de deploy com 404 e HTML a 1,5 s): o aviso
  certo, com o botão, com `navigator.onLine` verdadeiro. A emulação devolve 404 também depois de recarregar (o mesmo build
  faz o papel dos dois), então o caminho do botão não dá para medir nela; ESTIMADO: no deploy de verdade, a resposta
  atrasada da primeira tentativa já trocou a cópia da tela, e o "Recarregar" abre o build novo.
- **Offline 4 (baixa): textos e caminhos sem sinal de antes do RM-13.** `telaAbreAgora(href)` (com rede sim; sem rede só
  com a cópia do caminho em sr-pages) decide o fim do junto, o "Salvar depois" e o destino do cadastro. MEDIDO
  (junto-offline do kit, ajustado): sem sinal, o junto vai à página do aluno com as respostas gravadas.
- **Offline 5 (kit):** as cópias do pwa.js leem o CORE do sw.js (passam com 18 na M-B e 14 na base).
- **Peso 1 (média): o que saiu da raiz voltava repetido em vários arquivos.** `experimental.turbopackChunking.
  maxMergeChunkSize: 35000` no next.config.ts (padrão 200.000 bytes de código sem minificar). Testados 20.000, 30.000,
  35.000 e 40.000 em builds isolados (MEDIDO): 20.000 e 30.000 passavam da meta do /testar (169,4 e 168,3 KB) e 20.000
  também da do /abrir; 40.000 deixava o aquecimento das 18 telas em 807,9 KB; 35.000 fecha todas as metas com 775,5 KB
  (era 865,7). Tabelas de alimentos e de exercícios num arquivo cada (eram 7 e 2). A atribuição antiga desta entrada para
  o aumento ("4 telas novas e módulos que saíram da raiz") estava incompleta: cerca de metade do aumento nas mesmas 14
  telas era repetição (ESTIMADO pela lente de peso). Contra a base, por fluxo: 1º acesso por /abrir +4,8%, visitante da
  página inicial +6,7%, /testar até a lista +8,5%; /alunos → aluno e /abrir até "Salvar" abaixo da base.
- **Peso 2 (média): demo.ts estático pela dica de CREF.** `demo-ids.ts`; regra nova no grafo.b1.test; marcadores em todas
  as telas pré-renderizadas: o exemplo em nenhuma.
- **Peso 5 (baixa): a validação do "Colar aqui" num arquivo que ninguém guardava.** O carregador mora em precarga.ts e a
  pré-carga o pede para todo papel (o uso e a pré-carga pedem os mesmos arquivos).
- **Peso 6 (baixa, anterior à M-B): a latin-ext (84 KB) no aquecimento de todo aparelho.** Fora do aquecimento.
- **Ergonomia 1, regressão 3 e leitor 1 (média): a barra do "Gerar ficha".** `fixed` abaixo de lg com o espaço no fim do
  fluxo, `max-lg:my-0`, faixa prolongada até o menu, versão baixa com pouca altura, `pointer-events` no computador.
  Recusado: deixar a barra no fluxo deitado (o botão voltaria a ficar fora da tela). Números na ergonomia acima.
- **Ergonomia 2 e regressão 2: /entrar com perfis e o título errado no esqueleto.** MEDIDO (entrar-perfis-cls, 3
  rodadas): nenhum título errado à vista (base: "Comece agora" por 0,1–1,2 s), "Entrar" pronto em 2,06–2,08 s (base
  2,59–2,61), CLS 0,0005 (base 0,2344).
- **Ergonomia 6 (baixa, igual na base): o diálogo transbordava.** Coluna com teto, só o corpo rola, corpo `relative`.
- **Ergonomia 7, em parte: filtros do seletor de exercícios com 44 px no toque.**
- **Regressão 1 (média): a troca de exercício no treino abria o teclado.** `focarBusca={false}` na sessão.
- **Leitor 2 (baixa): casca do aluno sem id na tela de erro.** MEDIDO (casca-sem-id): "Aluno não encontrado…" por
  endereço e por navegação interna.
- **Leitor 3 (baixa): foco no body depois da falha sem rede.** MEDIDO (erro-sem-rede-foco, com `navigator.onLine` falso):
  depois da nova falha, foco em "Tentar de novo"; na demonstração, foco de volta no botão.
- **Leitor, nota (anterior à M-B): o foco voltava a um botão fora da tela.** `devolverFoco` rola só o necessário.

**Registrados para depois**

- **Peso 4: o aquecimento leva telas do personal para todo aparelho** (171,3 KB, ESTIMADO pela lente). Mandar o papel no
  "warm" e pular /alunos* e /receber para o aluno é barato, mas o aparelho que vira personal depois ficaria sem elas até a
  marca mudar. Depois do piloto, com o dado de quantos aparelhos são só de aluno.
- **Ergonomia 3: "Começar treino" a 131% em 360×612, 360×667 e 320×568** (números acima). Diminuir o título não basta
  (falta mais de uma linha); pôr o botão antes do seletor A/B/C muda a leitura do cartão. Decidir com o passo 2 do §7.
- **Ergonomia 5: barra de descanso a 131%** (números acima). Relógio menor e botões mais juntos mexem no RM-20 a 100%.
- **Ergonomia 7, o −/+ da carga e das reps (32×46 px, igual na base).** Com `w-11` o −/+ sumiria em 360 px a 100%,
  contra o aceite do RM-19. Escolha para o dono depois do §7.
- **Privacidade 1 e 2:** registrados em "Medição de uso", acima.
- **Kit: a guarda v3 deixou passar 5 pedidos /ingest uma vez** (Privacidade, acima). Próximo passo do kit: envolver o
  `fetch` com `keepalive` para /ingest no script de início da guarda, sem tirar o corpo dos roteiros que o leem.

**Recusados:** nenhum achado. Recusadas só as alternativas citadas em cada item (barra no fluxo deitado, recarregar
sozinho, $pageview com a busca).

### Testes

- `npx tsc --noEmit` limpo; `npx vitest run` com 134 arquivos e 2.632 testes (MEDIDO depois da correção da revisão).
- Mudaram de asserção: `aquecimento.test.ts` (o CORE de 14 para 18 e o texto "18 telas"); `next-steps.test.ts` (3) e
  `student-form-state.test.ts` (1), que comparam as URLs pelo rotas.ts (RM-13). Na correção da revisão, por decisão
  registrada acima: `questionario-form.b1` (texto do junto sem rede e o aviso com "Recarregar"), `backup-restore.b1` e
  `app-context.exemplo` (o texto sem rede só com `navigator.onLine` falso), `primeiro-acesso.b3` (o esqueleto do /entrar
  sem título; o formulário espera os perfis; `justify-start`; o "Recarregar" do /testar), `testar-exemplo.mb` (o import),
  `ui.mb` (o diálogo em coluna), `program-generator.mb` (a barra `fixed`), `correcao-revisao.r3` (a classe do `<main>`
  do /entrar) e `precarga.test` (a validação do colar entre os módulos de todo papel).
- Só o caminho ou o import mudou: history-view.c2, domain.test, transfer.test, local.cota.c5, questionario-apagar,
  report.r3, session-telas.r3 e volume-paridade.
- Novos: rotas, destino-inicial, grafo.mb, grafo.b1 (com a regra da integração e a do demo-ids), custom-registry, precarga,
  app-context.exemplo, colar-link.b1, backup-restore.b1, questionario-form.b1, demo-button.b1, zod-mini.b1, ui.mb,
  program-generator.mb, student-form.mb, program-editor.mb, visual.mb, hoje-ordem.b3, primeiro-acesso.b3,
  sessao-academia.b3, aluno.b4, testar-exemplo.mb e, na correção, correcao-revisao.mb (telaAbreAgora, foco do seletor na
  sessão, foco do DemoButton, carregador do colar, falha-de-carga) e casos novos em aquecimento (marca apagada no
  activate, 302 para a cópia antiga, latin-ext fora do aquecimento), precarga (pré-carga por papel), ui.mb (foco de volta
  rolando) e aluno.b4 (casca sem id).

### Depois do roteiro do dono (spec-m §7)

Entram aqui: M3-1 ("o que chegou = o que foi feito", com as duas versões da Conta); M3-2 (os três tetos do localStorage
medidos com a página descartável `M/mb/m3-2-teto-localstorage.html`, numa origem de teste: Safari do iPhone, app
instalado no iPhone e Chrome do Android; a constante do R4-02 usa o menor; no Chromium do computador a página mede
5.242.880 caracteres, com "a" e com "ç", e apaga tudo no fim); M3-3 (a ficha comparável preenchida); o resultado do
iPhone no silencioso.

## 2026-12-04 — Rodada 4

Itens R4-01 a R4-17 do adendo do estudo 3 (seção "rodada4"), re-escopados sobre o f6ecd94 (`rodada4/escopo.md` no
scratchpad da sessão), mais as decisões 1, 2, 3 e 6 do dono. Feita numa Fundação (F0: contratos de tipos, medição,
`sets.ts`, `espaco.ts`, `faixas.ts`, `recado.ts`, `nomeComTroca`), em quatro trilhas com arquivos separados (S sessão;
P personal, links e espaço; N alimentação e página inicial; M medição, Hoje e textos, mais o pacote do revisor) e na
costura da integração. Nenhuma dependência nova; a API pública do analytics.ts não mudou (só tipos novos exportados);
eventos novos só os pedidos (`storage_band`, `treinos_send_confirmed`) e chaves novas só `dias_pendente` e
`dias_desde_treino`, todos pela allowlist da R3-19 com teste. TRANSFER_VERSION 1, BACKUP_VERSION 2 e VERSION "v5" do SW
mantidos (nenhum campo obrigatório novo; o formato dos caches não mudou). Sem commit, push nem deploy nesta entrada.

Convenção: MEDIDO = número de script citado, base 148293e (o que está no ar; build `Txj3rg11YfWPaiSRCpcbV`, porta 3570)
× rodada 4 (build `N4vNrgpscD0_rLxoSjESa` da integração e, depois da correção da revisão, `JaQauxec7QhpJF3rebahh`,
porta 3571), no mesmo computador; ESTIMADO = conta ou leitura de código; HIPÓTESE =
precisa de aparelho real. Scripts e saídas na pasta `rodada4` do scratchpad (roteiro novo `rodada4/e2e/r4.js`, montado
de `rodada4/e2e/*.part.js`).

### Decisões do dono aplicadas (04/12, por delegação: "faz como você acha que deve ser feito")

- **Decisão 1 — recado do personal: sim.** `{data, texto até 280 caracteres}`, opcional no pacote da ficha (campo
  acessório: link antigo abre; app antigo descarta; malformado ou com 281 caracteres abre sem recado). O aluno vê
  "Recado de {primeiro} ({dd/mm}): …" no /abrir e no Hoje. Nunca vai para a medição de uso (`ph-no-capture` no campo,
  no texto mostrado e nas linhas; nenhum evento leva o texto, conferido nos corpos do /ingest), nunca entra na mensagem
  do WhatsApp, nunca é chamado de revisão.
- **Decisão 2 — cardápio automático fica, como exemplo.** `DietPlan.exemploDoApp` gravado só ao gerar (motor ou IA);
  a origem e o editor dizem "Exemplo calculado pelo app"; o diálogo diz que é exemplo e não plano individual. A marca não
  viaja no link (tirada no `buildFichaPacket`) e vai na cópia de segurança.
- **Decisão 3 — frase da dieta na página inicial:** h2 "Escreva o que comeu como no WhatsApp." e o parágrafo começando
  com "O app estima e mostra o que conferir." (saíram "Dieta sem planilha de nutricionista" e "entende porções").
- **Decisão 6 — não gravar o concorrente (STNDRD).** O M3-3 vale sem concorrente.
- **Decisões 4 e 5 — revisor profissional e jurídico: o dono ainda não tem quem revise.** Nada de conteúdo novo de saúde
  que dependa de revisão entrou no app (conferido: 200 exercícios e 135 com dica, como no f6ecd94; `exercises.ts` e
  `foods.ts` sem mudança; nenhum valor cru novo; a frase "pare este exercício e fale com…" no momento de marcar dor não
  entrou; rest-pause e cluster sem mudança). Tudo isso está pronto para aprovar em `app/docs/revisao/`:
  `LEIA-ME.md` (o que é cada pacote e para quem mandar), `revisao-profissional.md` (CREF e CRN: dor, questionário, as
  65 dicas, os "parecidos" da troca, frango e patinho crus A CONFERIR, porções usuais, rótulo do exemplo, regras de
  carga), `revisao-juridica.md` (LGPD, com a lista do que o dono preenche) e `rodada4-itens-a-aprovar.md` (o rascunho da
  trilha M só com os seis itens desta rodada, que a revisão profissional já inclui). Fora de `src/` e de `public/`:
  não vão para o build. Os scripts que geram as tabelas ficam no scratchpad (`rodada4/pacotes/_scripts`).
- **QA final, D1 — o que já está no app vai no pacote como "no app desde a rodada 4", não como proposta.** O QA achou
  que o pacote chamava de proposta itens que as trilhas puseram no app: na alimentação, "Pesou cru?" (só com o par cru que
  já estava na base e só por toque), o texto da porção usual, a ressalva "com porção usual em N itens" no conselho, a
  conversão de medida caseira à vista, o rodapé "Valores aproximados, principalmente da Tabela TACO." e o aviso de
  restrição do questionário; na carga, os 90% da pausa somados à faixa nova (F7); no jurídico, o recado, os dados novos
  da medição e os textos de apagar e remover. Decisão (04/12, por delegação): **ficam no app**. Cada um só acrescenta
  aviso, mostra a conta que já era feita em silêncio ou deixa a sugestão mais conservadora (carga menor); tirar seria
  esconder de novo uma regra que continua valendo. Nenhum traz valor nutricional, dica ou regra nova de exercício. O
  pacote foi corrigido: esses itens dizem "No app desde a rodada 4: revise o texto que está no ar", com o texto exato
  do código; o que voltar como "muda" ou "tira" entra numa rodada seguinte. Continuam propostas, fora do app: as 65
  dicas, os "parecidos", frango e patinho crus, a frase "pare este exercício e fale com…" no momento de marcar a dor (no
  treino seguinte ela já aparecia, A1), rest-pause e cluster, e a versão do texto do perfil (J6). A correção dos pacotes
  passou por três rodadas de verificação adversarial (texto contra o código e coerência), que acharam 10, 3 e 2 defeitos
  no profissional e 10, 4 e 5 no jurídico, todos corrigidos. Os que importam para o revisor: a política diz que quem
  treina sozinho autoriza os dados de saúde na Dieta e na Evolução, mas a caixa só existe na Dieta (J6, Pergunta 4); a
  mensagem pronta sobre dor e o registro da troca de exercício, que entraram no escopo da rodada 4, acrescentam dado e
  agora estão no J5; e o J9 prometia que nenhum identificador ia para a medição, o que era falso (R4-17, abaixo).
- **R4-17 — a medição deixa de levar os códigos do aluno e da ficha no endereço.** A verificação do pacote jurídico achou
  que o J9 prometia ao advogado "sem identificadores de alunos", mas o `$current_url` levava `/alunos/ver?id=<aluno>`,
  `/alunos/ver/ficha?id=…&pid=…`, `/treinos/ver?id=…` e `/sessao?p=<ficha>` (o achado pré-existente de "Para depois").
  Opções: (a) contar ao advogado e perguntar; (b) limpar agora. Decisão (04/12, por delegação): **(b)**. A regra do dono
  já era "a medição nunca leva ids"; os códigos não servem a nenhuma análise (as telas se distinguem pelo caminho); e é
  menos dado, não mais (LGPD, necessidade). `lib/url-da-medicao.ts` (puro, sem import) deixa só o caminho e os `utm_*`:
  sai a busca inteira (ids e `?k=`) e o `#`, e os ids dos caminhos antigos e do convite viram `:id`, `:pid` e `:codigo`.
  O `cleanUrl` do `before_send` passa a usá-lo, e as chaves limpas incluem `pathname` (`$pathname`, `$initial_pathname`,
  `$prev_pageview_pathname`). No navegador, todo evento passa pelo `before_send`, inclusive os da fila de antes do SDK
  (os erros do servidor e o `/flags` ficavam de fora: ver abaixo).
  Texto que não é endereço (`$direct`) passa como está. Testes: `url-da-medicao.test.ts` (15) e um caso novo no
  `before_send` de `analytics.fila.test.ts` (com `$set_once`).
  **Segundo vazamento, achado pela conferência contra o build local:** o pedido de feature flags do SDK (`/ingest/flags/`)
  não passa pelo `before_send` e levava em `person_properties.$initial_current_url` o endereço cru da primeira visita
  deste navegador (ex.: `/alunos/ver/ficha?id=<aluno>&pid=<ficha>`). Pré-existente (todo init desde a instrumentação).
  O app não usa flags nem pesquisas: `advanced_disable_flags: true` corta o `/flags` e a configuração remota
  (`/array/<token>/config`), dois pedidos a menos por abertura. Tudo o que a medição usa já estava no init (exceções,
  cliques, páginas, gravação desligada). MEDIDO no build local (token fictício, `/ingest` respondido no navegador):
  nenhum `/flags` nem `/array`, `$pageview` e `$exception` chegam (erro lançado na página), e o `r4.js` (sessão, painel,
  receber, decisão 1, hoje e privacidade) passa com a conferência nova: 278 endereços lidos, nenhum com busca fora de
  `utm_*`, `#` ou id; nenhum corpo com os ids dos dados fictícios (antes do corte do `/flags`, 1 falha: o id do aluno no
  `person_properties`).
  **Verificação final (duas lentes de código, só leitura, com o posthog-js 1.453.2 de verdade e o `before_send` real):**
  mais quatro saídas, todas corrigidas:
  (1) o SDK manda os ids de clique de anúncio que lê do endereço cru (`fbclid`, `gclid`, `msclkid`… e o `$fbc`) em
  chaves próprias, e o termo buscado tirado do referrer de buscador (`ph_keyword` e variantes): `mask_personal_data_properties:
  true` (os ids viram "<masked>", o `$fbc` some) e o `before_send` apaga o `ph_keyword` (o `$search_engine` fica);
  (2) os erros do servidor (`onRequestError` do @posthog/next) levavam o caminho com id das rotas antigas desenhadas no
  servidor: `beforeCapture` com `enderecoDoErroDoServidor` (mesma limpeza, `url-da-medicao.ts`);
  (3) o cabeçalho Referer do envio do fim da página (sendBeacon) e do script de erros levava o endereço inteiro para o
  `/ingest` (mesma origem): `Referrer-Policy: strict-origin` em todo o site, em vez de `disable_beacon` (que trocaria o
  beacon por fetch no pagehide, caminho que já escapava da rede de segurança dos roteiros de teste);
  (4) o toque em "Chamar" pela dor na fila do painel virava `$autocapture` (sem texto), e só ele ficava sem o
  `student_contacted`: dava para deduzir a dor. O link "Chamar" passa a ter `ph-no-capture` em todos os motivos (os
  outros continuam contados pelo `student_contacted`, com o motivo).
  E três reforços na limpeza: caminho sem a barra inicial com "?" ou "#" é cortado ali (como antes da R4-17), barras
  repetidas contam como uma, e o ramo do `catch` também troca os ids e tira usuário e senha.
  Achado da mesma verificação sobre o passado: antes da R4-17, além dos códigos, o endereço podia levar o **nome do
  personal** (`/hoje?personal=<nome>` depois de aceitar um convite; no modo local, só com personal e aluno no mesmo
  aparelho). MEDIDO: posthog-js real com o `before_send` real, nada vaza (ids, nomes, busca, ids de clique, termo
  buscado); a biblioteca do servidor com o `beforeCapture` real, nenhum id; build local: `Referrer-Policy: strict-origin`
  no cabeçalho, nenhum `/flags`, `$exception` chega, `r4.js` (sessão, painel, receber, decisão 1, hoje, privacidade) passa
  com as conferências novas (278 endereços sem id nem busca; nenhum `$autocapture` do "Chamar"). `vitest` 174 arquivos e
  2.979 testes; `tsc` 0. Fica para o advogado (J9, Pergunta 4): apagar no PostHog o que foi gravado antes com esses
  códigos e, se houver, com o nome do personal.
  **Verificação final dos pacotes (20 agentes, 3 rodadas por pacote, contra o código e o posthog-js real):** achou um
  vazamento de dor que o texto não previa, pela **posição dos elementos tocados**. A captura automática manda, para o
  elemento tocado e cada ancestral, `nth_child`/`nth_of_type`; uma linha que só existe com dor empurra os vizinhos, e o
  `ph-no-capture` da linha não os protege. Três lugares: o Histórico (desde a R3-7: a linha "Dor marcada em N
  exercícios" fica dentro do botão de cada treino), o painel "Último treino" da página do aluno (desde a R3-7: "Ver
  todos os treinos" ia de 3 a 6, e 6 só com dor) e /receber (novo na R4-16 a: a linha da dor dos treinos escondidos
  empurrava "Ver mais" e o bloco do "Registrar"). Opções: (a) declarar nos pacotes como pontos abertos (o que o
  workflow fez); (b) `ph-no-capture` em cada lugar; (c) tirar a posição de todo clique no `before_send`. Escolhida (c)
  + `ph-no-capture` no botão do Histórico, com ou sem dor: (c) fecha a classe inteira, inclusive linhas condicionais de
  saúde que ninguém listou (avisos da dieta, por exemplo); o Histórico leva o `ph-no-capture` porque ali a própria forma
  do que é tocado (a linha da dor ou o ícone dela) só existe com dor. Custo: nenhum (nada usa seletor por posição; nada
  depende do painel). No `$elements_chain` a posição vira "0", o valor que o SDK escreve quando não sabe, para não mudar
  o formato. O ponto de /receber nunca vai ao ar com a posição. Os outros dois entram na Pergunta 4 do J9.
  A mesma verificação achou um erro de conta no **5×5 de agachar com halteres** (F2): a regra dos números pares rodava
  sobre +2,5 e sugeria halteres que não existem (goblet 20 → 21,5; 8 → 9,5; afundo 12 → 13,5). Corrigido: soma 2,5 e
  fica no halter que existe logo abaixo, desde que passe da carga atual (20 → 22, 8 → 10, 12 → 14); os degraus de faixa
  não mudam (11 → 12, 14 → 16, 6 → 7). O F2 do pacote profissional descreve o comportamento novo. Os demais defeitos
  dessa verificação eram de texto e foram corrigidos nos pacotes (o corte "desde a rodada 4" agora avisa que vale
  quando cada aparelho carrega a versão nova, sem troca de VERSION do service worker: cada troca faz todos os aparelhos
  baixarem o CORE de novo, e a cópia guardada se renova na primeira abertura com rede). MEDIDO: `vitest` 174 arquivos e
  2.989 testes; `tsc` 0.

### O que mudou (por item)

- **Sessão (trilha S).** R4-01 b "Falar com {primeiro}" abaixo da linha da dor, só para aluno de link com telefone, nunca
  em "Ver como aluno", sem `track`. R4-03 (1) rascunho que não coube: linha fixa e diálogo de sair honestos, sem
  "salvo"; com gravação, os textos de antes. R4-03 (2) resumo: "Não coube neste aparelho: … não foi salvo." com "Tentar
  de novo". R4-07 a volta de pausa com faixa nova: estimativa × 0,9 ("Faz N dias e a faixa mudou: comece com cerca de X
  e ajuste."). R4-07 b guarda de digitação (`splitTypos`) e graviton (menor ajuda) no fim do treino e no espelho do link,
  com os mesmos helpers de `sets.ts`. R4-10 troca registrada (`ExerciseLog.trocadoDe`) e "X (no lugar de Y)" no
  Histórico, no /receber e no texto do envio. R4-11 a "Última vez (dd/mm): 80 kg × 8, 8". R4-11 b "por lado" (coluna,
  esquema, Histórico, CSV, ficha). R4-11 c tipo do recorde. R4-15 b seletor da troca já filtrado no grupo.
- **Personal, links e espaço (trilha P).** R4-02 (1) medidor (Conta, avisos de 70% e 90% em /alunos e /receber) e (3)
  `storage_band`. R4-03 (3) registro do envio que não gravou: nenhuma tela diz "copiada às" nem "Envio iniciado".
  Decisão 1 no pacote e na gravação no aluno. R4-12 a parcial no desempate e na linha do cartão; R4-12 b dor recente
  (14 dias) na pendência, na fila e na mensagem; o "Chamar" por dor não gera `student_contacted` (correção da revisão:
  sem `reason`, a ausência da chave revelava a dor). R4-16 a "Ver mais N" (até 20) e a dor
  dos treinos escondidos. R4-14 b textos de remover e de apagar. R4-06 e `dias_desde_treino`.
- **Alimentação e página inicial (trilha N).** R4-08 a porção usual marcada ("Sem quantidade: usei … Ajuste se foi
  diferente.", "· N itens com porção usual", ressalva nos conselhos, placeholder com quantidades, demonstração igual);
  R4-08 b restrições do questionário na aba Dieta do personal e no diálogo do cardápio; R4-08 c "Trocar" (mesmos gramas,
  sem fator cru→cozido) e "Pesou cru?" (só arroz, macarrão e feijão carioca, que já têm par na base); R4-08 d conversão
  das medidas caseiras ("3 colheres de servir ≈ 135 g (arroz branco cozido: 1 colher de servir = 45 g)"); R4-14 a e
  decisão 3 na página inicial; R4-17 a IA da dieta não se apresenta como nutricionista; decisão 2.
- **Medição, Hoje e textos (trilha M).** R4-06 c `app_build` em todo evento e erro (`build-sha.ts`, sem import) e
  `acompanhado` no contexto; R4-06 d `treinos_send_confirmed`; R4-06 e `dias_pendente`; decisão 1 no Hoje e no /abrir;
  R4-13 convite de retomar com caminho e "Semanas seguidas" só a partir de 2; R4-14 a frase do pwa; R4-11 d o que o
  volume não conta.

### Decisões e desvios (com o motivo)

- **Teto do espaço provisório até o M3-2.** `TETO_ESPACO = { padrao: 5_000_000, webkit: 2_500_000 }` numa constante só
  em `lib/espaco.ts`, com comentário apontando o M3-2 (HIPÓTESE até medir no iPhone e no Android); `ehWebKit` por função
  pura testada (8 navegadores). Conta caracteres de chave + valor de todas as chaves da origem.
- **"Finalize para salvar" (adendo) recusado:** perto da cota, finalizar também grava; a linha diz o que acontece sem
  mandar finalizar. Sem nada deste treino guardado: "se o app fechar, ele se perde"; com uma versão anterior guardada
  (correção da revisão): "se o app fechar, o treino volta com N de M séries feitas", o número que o Hoje oferece. O
  "Concluir" do resumo segura uma vez para mostrar a falha, e de novo só se outra parte falhar depois.
- **`copiar_de_novo` fora do enum:** "Enviar de novo" já gera `treinos_link_sent` com `where: "hoje"` e `resend`.
- **Rodapé "Valores aproximados, principalmente da Tabela TACO.":** a base também usa USDA e rótulos (foods.ts:3-9).
- **Decisão 3 em h2 + parágrafo:** a frase inteira num h2 daria ~5 linhas a 360 px (ESTIMADO). O título final da página
  ("O próximo treino já começa com a carga da última vez.") desceu para 1,75rem no celular: 3 linhas a 360 px e 4 a 320
  (MEDIDO no navegador, roteiro r4 "inicio"); com 2,2rem seriam 5.
- **`build-sha.ts` e `unregister` no `setContext`.** `versao.ts` importa transfer.ts e zod: o SHA foi para um módulo sem
  import (reexportado por versao.ts). `app_build` é registrado no init (fila e erros de antes do SDK) e de novo no
  `setContext` (o `reset` apaga o contexto). `setContext` chama `unregister` para chave `undefined` (a assinatura não
  muda): sem isso o personal que abre o app depois de um aluno no mesmo aparelho levaria o `acompanhado` dele.
  `CONTEXT_PROPS` é lista fechada conferida por inventário no teste (não filtra em tempo de execução: o próprio SDK chama
  `register` com chaves dele, e analytics.ts não pode importar a lista sem peso).
- **`acompanhado` fora também em "Ver como aluno" (integração).** Ali quem usa é o personal, no aparelho dele: a chave
  fica ausente, como para o personal (antes da correção o evento saía com `acompanhado: true`, MEDIDO no roteiro).
- **Recado guardado no registro do aluno no aparelho do personal (`Profile.recadoParaAluno`).** Há três pontos que
  montam o link (diálogo da página do aluno, barra do editor, barra da Dieta): se o recado fosse só um campo do
  diálogo, um envio pela barra mandaria o link sem ele e o recado sumiria no aluno. O `useFichaLink` lê o registro do
  aparelho na hora de montar, então os três levam o mesmo, até o personal tirar. No aluno, `remoteCoach.recado` é
  substituído a cada link (link sem recado tira o recado). Vai na cópia de segurança (registro do aluno inteiro).
- **Helpers de carga (F0) na versão da trilha P:** `cargaDeTrabalho` devolve `null` sem carga e `cargaParaEspelhar`
  devolve `null` sem mudança (os dois chamadores já tratavam). Paridade fim do treino × espelho do link: 48.000 casos
  iguais (session-flow.paridade.r4) e 9 casos S×P (paridade-carga.r4); os dois testes ficam. Na correção da revisão os
  dois (e `cargasDoTreino`) saíram de `sets.ts` para `espelho-carga.ts` (peso: `sets.ts` está na raiz de todas as telas)
  e a guarda de 2× ganhou a confirmação pelo treino anterior (abaixo, "Correção da revisão").
- **R4-07 a:** sem pausa, 25.344 casos iguais aos do f6ecd94; com pausa, 3.717 mudam, todos do tipo "primeira" e com
  carga menor ou igual. O tipo continua "primeira" (a medição de carga editada não muda). Se os 10% a menos caem
  abaixo do primeiro degrau, vale a estimativa sem redução.
- **R4-11 a agrupa séries seguidas com a mesma carga** ("102,5 kg × 10, 10, 10, 10"): uma carga por série daria ~81
  caracteres e 3 linhas a 320 px (ESTIMADO); agrupado cabe em 1 linha a 360 e 2 a 320 (MEDIDO). As cópias [R4] do kit
  leem "42,5 kg × 10, 9".
- **R4-11 b:** as repetições são por lado; a carga é a que a pessoa registra (o app não soma nem divide lados). O
  rótulo acessível do campo continua "Reps da série N"; o cabeçalho diz "(cada lado)" e, desde a correção, descreve o
  campo (`aria-describedby`) para o leitor de tela ouvir o lado. Na folha da ficha
  (`ficha.tsx`, costura) "por lado" vai numa linha própria, para a coluna não apertar o nome a 320 px.
- **R4-11 c:** o tipo do recorde fica numa linha abaixo da marca (inline apertaria o nome truncado a 320 px).
- **R4-10:** `trocadoDe` só quando o exercício que sai está no dia da ficha (treino livre e exercício acrescentado na
  hora não têm "no lugar de"); a carga do substituto nunca vai para o exercício da ficha. Nenhum nome de exercício na
  medição (o evento continua só com a contagem de trocas).
- **R4-15 b:** digitar na busca também tira o filtro automático (sem isso, "leg press" na troca do supino cairia em
  "Nenhum exercício encontrado"). O editor da ficha não muda.
- **R4-02:** `storage_band` sai de /alunos e da Conta (o /receber só mostra o aviso), 1 vez por dia por aparelho com a
  chave `sr:v1:espaco-medido-em`; sem conseguir gravar o dia, não envia. O aviso prefixa o número ("Espaço do app neste
  aparelho: 72%. Faça uma cópia de segurança. …"). Sem link de cópia dentro do aviso. No /alunos, desde a correção da
  revisão, o lembrete de cópia (com "Fazer agora") aparece logo acima sempre que há aviso, mesmo fora do prazo de 14
  dias (antes, com uma cópia recente, o aviso pedia a cópia sem caminho). No /receber, nada: o link tiraria o personal do
  registro dos treinos.
- **R4-03 (3):** o envio continua medido do mesmo jeito (o WhatsApp abriu ou a mensagem foi copiada); só a tela muda
  e quem chama não recebe `onSent`. Texto novo `TEXTO_REGISTRO_FICHA_FALHOU` (o antigo falava de treino).
- **R4-12 b:** a dor vem antes de tudo no motivo do contato e logo depois de "sem ficha" na ordem das pendências; a
  mensagem só pergunta ("… no exercício {nome} no treino de dd/mm. Como está? Me conta que a gente ajusta.").
- **R4-08 b:** "doença celíaca" não é nomeada na linha das restrições: ela já liga o aviso fixo da aba, que não nomeia
  condição. Nenhum alimento é filtrado.
- **R4-08 a:** a ressalva da porção usual entra só nos conselhos que comparam com a meta (calorias e proteína) e o
  total não vira "parcial". **R4-08 c:** "Trocar" marca o item como editado e tira o "Confira", como editar a
  quantidade; o feijão preto fica sem "Pesou cru?" (não tem par cru na base). **R4-08 d:** medida da base mostra o nome
  do alimento; medida genérica mostra "(medida usual: …)".
- **Decisão 2:** editar o cardápio gerado não tira a marca (a base continua sendo o exemplo do app); "Montar do zero" e
  "Usar como cardápio" não levam a marca. No aluno o cardápio do personal chega como "Cardápio de {personal}". O
  `mesmoConteudo` da restauração compara a marca: uma cópia antiga sem ela conta como conteúdo diferente e vale a data
  (não é bug; registrado).
- **R4-13:** o link do convite some em "Ver como aluno", com personal sem telefone (fica o texto) e para quem treina
  sozinho sem ficha (o estado vazio já tem "Montar ficha"). Sem `track` no convite: medir pediria um `where` novo
  (decisão do dono).
- **Decisão 1 no /abrir:** a linha do recado vem no mesmo render do conteúdo (nenhum esqueleto novo), DEPOIS do botão
  de salvar (correção da revisão: logo abaixo do título, um recado de 110 caracteres já tirava "Salvar no meu celular"
  da primeira tela a 360×667; o Hoje mostra o recado de novo). Nome provisório "Personal" vira "Recado do seu personal".
- **Integração — peso.** O 1º build da rodada pôs +0,86 KB na raiz de todas as telas (MEDIDO): `data/local.ts`, que o
  app-context leva para todas as telas, importa `repository.ts`, que importava `attention.ts` inteiro (com os textos
  novos de dor e parcial do painel). As contas que o resumo do aluno usa (`calendarDaysSince`, `weeklyGoal`,
  `sessionsThisWeek`, `dorRecente`) foram para `attention-base.ts` (só importa ids.ts); `attention.ts` reexporta tudo
  (nenhum importador antigo muda) e só o /alunos o importa. A raiz ficou 1,0 KB menor que a da base. O medidor do
  espaço saiu de `link-client.ts` (que vai no /abrir) para `espaco-client.ts` (só /alunos, /receber e Conta). Regra nova
  em grafo.mb (raiz sem attention.ts; link-client sem espaco*). Sem isso, /abrir (215,2) e /testar (168,1) passavam das
  metas.
- **Integração — costura.** `proximos-passos.tsx` passa `onProfileChange` ao `SendToStudent` (sem isso, um recado salvo
  pelo passo "Enviar a ficha" sumiria na gravação seguinte feita com o aluno de antes em memória); a barra da Dieta
  mostra `TEXTO_REGISTRO_FICHA_FALHOU` (`textoDoToqueDaFicha`). `transfer-client.r3-1.test.ts:477` passou a fixar o
  relógio (o treino do teste é de 01/12: com o relógio real depois dessa data a ordem dependia do dia; mesma asserção).
- **Opcionais não adotados:** link "Fazer a cópia de segurança" dentro do aviso do espaço (acima: no /alunos o caminho
  é o lembrete de cópia forçado); trocar "um cardápio base"
  em next-steps.ts (teste exato, e não é onde o cardápio aparece).

### Correção da revisão (lentes "código, dados e privacidade" e "navegador, celular e regressão")

Cada achado foi conferido no código antes de mexer; todos procedem, e todos foram corrigidos (nenhum recusado). Onde a
revisão dava duas saídas, a escolhida e o porquê estão no item.

- **Guarda de 2× do espelho de carga (média, R4-07 b).** Comparava só com a carga da FICHA: depois de um salto real
  (leg press de 30 na ficha e treinos de 70; 72,5; 75; 80; 90) a ficha ficava em 30 para sempre nos dois aparelhos
  (no 148293e ia a 90); e o `mirrorLoads` aplicava só o último treino do lote contra a ficha de antes do lote (25 → 40
  → 55 ficava em 25 no personal, 55 no aluno, e o reenvio da ficha fazia o aluno voltar a 25). Agora:
  `cargaParaEspelhar(atual, nova, anterior)` aceita o salto acima de 2× quando o treino anterior desse exercício já
  estava no patamar novo (`nova ≤ 2 × anterior`): o 1º treino no patamar novo não muda a ficha, o 2º seguido muda (dois
  erros de digitação iguais seguidos também passariam: aceito, é raro e o personal vê no envio). O fim do treino passa
  os treinos de antes dele; o `mirrorLoads` aplica os treinos um a um, na ordem, com os treinos que já estavam no
  aparelho como histórico (o `importTreinos` passa os que já tinha; o `importFicha` já passava todos). Os helpers saíram
  de `sets.ts` (raiz de todas as telas: o 1º build da correção pôs +0,2 KB em todas) para `espelho-carga.ts` (só importa
  sets.ts; regra nova em grafo.mb); `cargasAnteriores` mora em session-flow.ts (só a sessão usa). Limite conhecido: o
  "anterior" é o último treino que o aparelho conhece; um treino que o aluno nunca mandou pode fazer os dois aparelhos
  decidirem diferente só nesse caso de salto. MEDIDO (vitest `espelho-lote.r4`): 90 nos quatro caminhos (aluno, personal
  um link por treino, personal em lote, reenvio); 55 no lote 25 → 40 → 55; uma grade de 4.374 sequências de 3 treinos
  dá a mesma carga nos quatro caminhos.
- **`student_contacted` sem `reason` revelava a dor (média).** Todo outro motivo da fila leva `reason`, então a ausência
  da chave era um derivado de dor. Agora o "Chamar" por dor não gera evento nenhum (`contatoParaMedicao` devolve null).
  MEDIDO no roteiro (cenário "painel"): nenhum `student_contacted` depois do "Chamar" da Duda.
- **Aviso do resumo só com a última parte (média, R4-03 2).** A dor que não coube sumia do aviso quando a anotação
  também falhava. Agora o aviso soma as partes desde a última gravação que deu certo ("Não coube neste aparelho: o
  sentimento e a anotação não foram salvos."; concordância de plural e gênero), some todo quando uma gravação dá certo,
  "Tentar de novo" grava o resumo inteiro e o "Concluir" segura de novo se uma parte nova falhar. MEDIDO no roteiro.
- **`TEXTO_REGISTRO_FICHA_FALHOU` falso no reenvio (baixa).** "a ficha aparece como não enviada" contradizia a página,
  que continua com o envio anterior. Agora: "Não deu para registrar este envio neste aparelho; a situação do envio não
  mudou." (vale no 1º envio e no reenvio; vitest `registro-ficha-reenvio.r4`).
- **Rascunho que deixou de caber (as duas lentes).** O texto dizia que tudo se perdia, mas a última versão que coube
  continua no aparelho e o Hoje oferecia "Continuar" com ela. Escolhido dizer com quantas séries o treino volta (marcar
  o rascunho antigo no Hoje exigiria gravar, justamente o que está falhando): quando a gravação passa a falhar, a sessão
  lê uma vez o que ficou guardado deste treino (`rascunhoGuardado`, o mesmo `readDraftInfo` do Hoje) e diz "Acabou o
  espaço do app neste aparelho: se o app fechar, o treino volta com 1 de 13 séries feitas." e, no diálogo, "Se sair
  agora, o treino fica em Hoje com 1 de 13 séries feitas; o que você marcou depois disso se perde.". Sem nada deste
  treino guardado, os textos de antes. MEDIDO no roteiro (cenário novo "correcao"): o Hoje mostra "1 de 13 séries
  feitas", o número que a sessão disse.
- **Testes dependentes do fuso (baixa).** `vitest.config.ts` fixa `TZ=America/Sao_Paulo` antes de os processos dos
  testes nascerem. MEDIDO: com `TZ=Pacific/Kiritimati` na máquina, 173 arquivos e 2.956 testes verdes.
- **Recado empurrava o botão do /abrir para fora da 1ª tela (média, decisão 1).** Escolhido pôr o recado DEPOIS do botão
  (cortar em 2 linhas esconderia parte de um texto do personal; o Hoje mostra o recado de novo). MEDIDO com o recado de
  280: "Salvar no meu celular" termina em 611/667 a 360×667 e em 651/667 a 320×667, os números da base sem recado. No
  fluxo de quem já tem o app ("Atualizar minha ficha"), o botão termina em 668/667 a 360×667 pelas linhas de
  atualização, não pelo recado (não medido na base; registrado).
- **"por lado" escondia "dor marcada" no cabeçalho fechado a 320 px (baixa, R4-11 b).** Escolhido deixar o subtítulo
  quebrar linha (tirar o "por lado" do cabeçalho esconderia a informação até abrir). MEDIDO a 320×667 com letra a 100% e
  a 130%: "3 × 10–12 por lado · 0/3 feitas · dor marcada" inteiro, sem rolagem horizontal.
- **Aviso forte do espaço sem caminho para a cópia no /alunos (baixa, R4-02).** `BackupReminder` ganhou `forcar`: com
  qualquer aviso do espaço, a linha da cópia com "Fazer agora" aparece mesmo com uma cópia recente (sem módulo novo; um
  link para /conta#copia dependeria da rolagem até um painel que carrega depois). MEDIDO: "Fazer agora" 95×44 a 72% e a
  92% com uma cópia de 2 dias; sem aviso, nada (como antes).
- **Leitor de tela não ouvia "cada lado" (baixa, R4-11 b).** O campo "Reps da série N" do unilateral é descrito
  (`aria-describedby`) pelo cabeçalho "Reps (cada lado)"; o nome não muda (os seletores do kit continuam). MEDIDO.

### Para depois (com gatilho)

- **R4-04 b** (o rótulo "recebidos" para treino feito no aparelho do personal): quando `workout_completed` com
  `viewing_as_student=true` e `app_mode=local` aparecer entre os personais do piloto.
- **R4-12 c** (o personal ver o treino sem abrir o link): no modo local, abrir o link no /receber já é ver; volta com a
  nuvem (#18).
- **R4-14 c** (id do texto de autorização): quando um texto de autorização mudar (decisão 5, jurídico) ou no G3-4.
- **R4-15 a** (funil do primeiro treino): medir o abandono entre `onboarding_completed` e `workout_started` no piloto.
- **R4-16 b** (a lista de enviados para em 500): ~3 anos a 3 treinos por semana (ESTIMADO); quando houver aluno com
  300+ treinos no aparelho.
- ~~**Achado pré-existente (desde a M-B, fora desta rodada):** o `$current_url` dos eventos leva os parâmetros das
  cascas e da sessão (`/sessao?p=<id da ficha>&d=A`, `/alunos/ver/ficha?id=<aluno>&pid=<ficha>`), ids aleatórios do
  aparelho, sem nome.~~ Resolvido na própria rodada 4 (R4-17, em "Decisões do dono aplicadas"). Continua com o
  advogado: apagar no PostHog os eventos antigos que levam esses códigos (J9, Pergunta 4).

### Medição: base 148293e × rodada 4

**Código (MEDIDO):** `npx tsc --noEmit` 0 erros; `npx vitest run` 170 arquivos e 2.936 testes, todos verdes (M-B: 134 e
2.632). Asserções mudadas, nenhuma afrouxada: `engine.test.ts:943` (R4-07 a, agora `toEqual` exato com 65 kg e o texto
novo; antes 72,5 kg), `attention.test.ts:290` (ordem nova com `dor_marcada` depois de `sem_ficha`),
`analytics.ux0.test.ts:32/34` (as listas exatas com `dias_pendente` e `dias_desde_treino` no fim),
`nutrition.handoff.test.ts:236-237` (o resumo de "texto todo reconhecido" ganha "· 1 item com porção usual", comparado
com `analyzeDiet(..., { porcaoUsual: 1 })`) e `transfer-client.r3-1.test.ts:477` (relógio fixo; mesma asserção). Testes
que leem a fonte e só mudaram o caminho do import (medidor movido para `espaco-client.ts`): espaco-telas.r4,
espaco-medicao.r4, link-client.r4 e espaco.test (que passa a conferir também o arquivo novo). Nenhum teste apagado.

**Depois da correção da revisão (MEDIDO):** tsc 0 erros; vitest 173 arquivos e 2.956 testes, todos verdes, também com
`TZ=Pacific/Kiritimati` na máquina (o config fixa São Paulo). Arquivos de teste novos: `espelho-lote.r4`,
`registro-ficha-reenvio.r4`, `rascunho-guardado.r4`. Asserções mudadas, nenhuma afrouxada: `attention.r4` e
`espaco-medicao.r4` (com dor, NENHUM `student_contacted`, em vez de um sem `reason`: mais estrito); `envio-ficha.r4:31`
(o texto novo da falha do registro); `textos-m.r4` (o recado do /abrir depois do botão, e não entre o título e a lista);
`sessao.r4` (fonte: `setGuardado`, `textoRascunhoNaoCoube(guardado)`, `textoSairDoTreino(rascunhoGravado, guardado)`,
"Tentar de novo" com `persist(null)` e a lista que soma as partes); `sets.r4` só mudou o caminho do import
(`espelho-carga.ts`). Testes acrescentados em `session-flow.r4` (várias partes no aviso), `sessao.r4` (descrição
"(cada lado)" e subtítulo sem `truncate`), `backup-reminder.u7b` (`forcar`), `espaco-telas.r4` (o /alunos força a linha
da cópia) e `grafo.mb` (espelho-carga.ts fora da raiz, só com sets.ts).

**Grafo (MEDIDO):** grafo.b1 e grafo.mb verdes, com as regras novas (F0: `espaco.ts`, `faixas.ts`, `recado.ts` e
`sets.ts` sem import de valor fora de `format.ts`; integração: a raiz sem `attention.ts`, o `link-client.ts` sem o
medidor). Marcadores do build (`mb-markers-v3`, 22 telas): iguais aos da base em todas (posthog, supabase e o exemplo em
nenhuma; /entrar, /testar e /inicio sem nada pesado; /questionario só zod/mini; /abrir exercises e zod/mini; /receber
exercises, anamnese-ficha e zod/mini; / foods e o leitor da dieta).

**Peso (MEDIDO, KB gzip-6 antes do load, sem noModule, `peso-todas.js`; metas da M-B):**

| Rota | Base | R4 | Δ | Meta |
|---|---|---|---|---|
| / | 197,2 | 197,7 | +0,5 | 205 |
| /entrar | 176,3 | 175,3 | −1,0 | 180 |
| /abrir | 212,6 | 213,0 | +0,4 | 215 |
| /questionario | 225,7 | 225,3 | −0,4 | 228 |
| /receber | 257,5 | 259,2 | +1,7 | 263 |
| /testar | 167,3 | 166,2 | −1,1 | 168 |
| /hoje | 261,7 | 263,6 | +1,9 | 275 |
| /sessao | 249,0 | 251,1 | +2,1 | 262 |
| /alunos | 299,9 | 304,8 | +4,9 | 307 |
| /inicio, /privacidade, /termos | 165,0 · 164,2 · 164,2 | 164,0 · 163,2 · 163,2 | −1,0 | — |
| /alunos/ver (e /alunos/[id]) | 365,8 | 369,8 | +4,0 | — |
| /alunos/ver/ficha, /treinos/ver, [id] | 305,2 · 295,0 | 306,9 · 296,7 | +1,7 | — |
| /alunos/[id]/ficha/nova, /treinos/novo | 281,2 · 280,0 | 282,6 · 281,4 | +1,4 | — |
| /treinos | 205,4 | 205,9 | +0,5 | — |
| /historico | 232,1 | 233,6 | +1,5 | — |
| /evolucao | 241,9 | 243,1 | +1,2 | — |
| /dieta | 311,3 | 314,1 | +2,8 | — |
| /conta | 257,7 | 259,3 | +1,6 | — |
| /onboarding | 209,3 | 210,1 | +0,8 | — |

Todas as metas fecham. A raiz de todas as telas ficou 1,0 KB menor (attention.ts fora dela), então o acréscimo próprio
de cada rota é o Δ mais 1,0. Explicação do que passa de +0,5 (ESTIMADO pelo que cada rota importa, conferido pelos
textos novos nos chunks): /receber, o recado e a troca no esquema do link, a lista "Ver mais" e a dor dos escondidos,
o aviso e o medidor do espaço, a faixa de dias; /hoje, o recado, o convite com caminho, "Semanas seguidas", o
`treinos_send_confirmed`, a faixa de dias do envio e a regra de pausa e o tipo de recorde (progression); /sessao, os
textos e regras de 9 itens da trilha S (≈ +1,8 KB pela medição da trilha); /alunos, os textos do painel (attention.ts
saiu da raiz e entrou aqui, ≈ +1 KB) mais dor, parcial e o aviso do espaço; página do aluno e editores, o recado no
envio (transfer-share), a troca e o "por lado" no Histórico e o toque que não registrou; /dieta, porção usual, conversão,
"Pesou cru?", "Trocar", restrições e o exemplo do app (nutrition.ts ≈ +0,9 e diet-view ≈ +0,6 pela trilha N);
/historico e /evolucao, "por lado", "(no lugar de …)" e a frase do volume. Nenhum módulo pesado novo.

**Peso depois da correção da revisão (MEDIDO, build final `JaQauxec7QhpJF3rebahh`, mesmo método; base → correção, e a
diferença para a tabela acima):** / 197,5 (+0,3; −0,2) · /entrar 175,2 (−1,1; −0,1) · /abrir 213,2 (+0,6; +0,2) ·
/questionario 225,2 (−0,5; −0,1) · /receber 259,5 (+2,0; +0,3) · /testar 166,1 (−1,2; −0,1) · /hoje 264,1 (+2,4; +0,5) ·
/sessao 251,6 (+2,6; +0,5) · /alunos 305,1 (+5,2; +0,3) · /inicio, /privacidade, /termos −1,1 a −1,2 · as outras telas
do painel +0,2 a +0,3 sobre a tabela acima (/alunos/ver 370,1; /dieta 314,4; /conta 259,5; /historico 233,9). Todas as
metas fecham. A raiz ficou 0,1 a 0,2 KB menor que na integração (as contas do espelho saíram de `sets.ts`); o que sobe
é o `mirrorLoads` treino a treino (/abrir, /receber e o pedaço comum do painel, que leva session-flow.ts e
transfer.ts), o aviso do resumo com várias partes (session-flow.ts) e os textos do rascunho guardado
(workout-draft.ts: /hoje e /sessao). Marcadores das 22 telas iguais aos da base.

**Tempo (MEDIDO, Android médio emulado, pares intercalados base 3570 / R4 3571, 2 pares do `run-all.sh` com
ETAPAS=tempo,liefi, mais 2 rodadas de /testar e /hoje e 5 pares de INP da sessão; mediana; guarda: base + 10%):**

| Medida | Base 148293e | R4 | Δ |
|---|---|---|---|
| LCP /abrir#d= | 2,17 s | 2,20 s | +1,4% |
| LCP /questionario#d= | 2,26 s | 2,25 s | −0,4% |
| LCP /receber#d= | 2,36 s | 2,36 s | 0% |
| LCP /entrar | 1,96 s | 1,92 s | −2,0% |
| LCP / | 0,85 s | 0,83 s | −2,4% |
| pronto /abrir, /questionario, /receber | 2,23 · 2,32 · 2,46 s | 2,25 · 2,30 · 2,54 s | +0,9% · −0,9% · +3,3% |
| conversão /abrir → "Começar treino" | 0,88 s | 0,85 s | −3,4% |
| Android médio + SW /hoje → "Começar treino" | 1,05 s | 1,05 s | 0% |
| sinal fraco: /hoje → "Começar treino" · "Começar" → "Série 1 feita" · menu Treinos | 0,67 · 2,24 · 2,13 s | 0,66 · 2,25 · 2,16 s | −1,5% · +0,4% · +1,4% |
| /testar até a lista | 3,53 s | 3,54 s | +0,3% |
| LCP /testar · LCP /hoje | 3,39 · 1,76 s | 3,44 · 1,74 s | +1,3% · −0,7% |
| INP da sessão (pior interação, 5 pares) | 112 ms | 104 ms | −7% |

Nada passou da guarda; o medidor do espaço roda em ocioso depois do load (o LCP do /receber não mudou). 0 "Failed to
proxy" nos logs dos dois servidores; o proxy de diagnóstico não recebeu nenhum pedido.

**Tempo depois da correção da revisão (MEDIDO, build final, pares intercalados base 3570 / correção 3571: LCP em 3 pares
× 3 execuções, mediana dos pares; INP da sessão em 5 pares; /testar e /hoje em 1 par, Android médio):** LCP /abrir 2,20 →
2,23 s (+1,6%); /abrir com recado de 280 2,23 → 2,19 s (−1,8%); /receber 2,35 → 2,36 s (+0,5%); /questionario 2,27 →
2,26 s (−0,5%); /entrar 1,96 → 1,96 s (0%); /testar 3,46 → 3,42 s (−1,0%); INP da sessão 104 → 96 ms; /testar até a
lista 3,52 → 3,54 s (+0,4%); /hoje pronto 1,86 → 1,82 s (−1,7%). Nada perto da guarda de +10%; 0 "Failed to proxy". No
/abrir com recado, o elemento do LCP continua sendo o recado na tela do medidor (que é alta o bastante para mostrá-lo
abaixo do botão); o tempo não piora. Tabela em `rodada4/correcao-tempo-tabela.md` do scratchpad.

**Roteiros (MEDIDO, com a guarda de medição):**
- Roteiro novo `rodada4/e2e/r4.js` a 360×740 (320 nos textos longos): 14 cenários, 204 conferências, todas certas, 0
  erros de página (sessão, sem "Falar com", /receber com 12 treinos, painel, espaço a 72% e 92% no Android e no iPhone,
  registro do envio que falha, ciclo do recado, Hoje, Dieta, textos de remover e apagar, compatibilidade, privacidade dos
  corpos do /ingest, volume e pwa).
- Privacidade: 35 eventos lidos; `app_build` em todos os do app (inclusive o `$exception` da falha do resumo); o único
  sem ele é um `$set` que o próprio SDK manda em localhost (`$internal_or_test_user`); `acompanhado` só no aluno (true
  no de link); `storage_band` só com a faixa; `treinos_send_confirmed` só com resposta, where e n; `dias_*` só faixa;
  nenhum corpo com o recado, nomes, telefones, o exercício da dor, carga ou "amendoim"; URLs sem `?k=` e sem `#`.
- Kit e2e (cópias da M-B): beta 9/9, tester 9/10, tester2 4/7, tester3 7/7, pwa 4/4, questionario 27/27; as 4 falhas
  são as mesmas da base, nos mesmos passos (rodado também contra a 3570).
- Cópias da R3/M-B: beta 9/9, tester 10/10, tester2 7/7, pwa 4/4, leitor-de-tela 18/18, restaurar-dois-contextos 15/15.
  Caronas [R4] 9/9; estudo2 [R4] 14 PASS, com r3-2 e o rollback BLOQUEADOS como na M-B (pedem o build 50b5d58).
  Costura sem rede 21/21; leitor nas telas novas 34/34; CORE 18/18 no cache do SW.
- Compatibilidade: ficha e treinos v1 da M-B abrem no R4; ficha do R4 com recado abre no 148293e (recado descartado);
  treinos do R4 com troca e dor abrem e registram no 148293e; cópia com os campos novos e cópia baixada da Conta do R4
  restauram no 148293e; cópias v2 antigas restauram no R4. TRANSFER_VERSION 1, BACKUP_VERSION 2, VERSION "v5".
- Não rodado: o cenário de deploy 148293e → R4 com SW aquecido (`estudo2-deploy-mb.r4.car.js`): ele reconhece o build
  antigo pela falta do /inicio, que os dois builds agora têm; precisa de uma cópia adaptada antes da publicação.
- **Depois da correção da revisão (MEDIDO, build final `JaQauxec7QhpJF3rebahh`):** roteiro `r4.js` remontado das partes
  (as conferências que mudaram com a correção estão marcadas `[correção]`; o original ficou em `r4.js.pre-correcao`) com
  o cenário novo "correcao": 15 cenários, 236 conferências, todas certas, 0 erros de página. Kit e2e: as mesmas 60
  certas e as mesmas 4 falhas da base (tester "painel"; tester2 em 3 passos). Cópias da R3/M-B: beta 9/9, tester 10/10,
  tester2 7/7, pwa 4/4, leitor-de-tela 18/18, restaurar-dois-contextos 15/15. Caronas [R4] 9/9; estudo2 [R4] 14 PASS
  (r3-2 e o rollback BLOQUEADOS, pedem o 50b5d58); costura sem rede 21/21 (com `COPIA`); leitor nas telas novas 34/34;
  CORE 18/18 no cache. Compatibilidade (cenário "compat"): os mesmos 8 casos certos. TRANSFER_VERSION 1, BACKUP_VERSION
  2, VERSION "v5" e `public/` sem mudança.

## Registro de releases

Uma linha por publicação em produção, inclusive rollback (formato do checklist de release da rodada 3). O deployment vai
pelo id da Vercel (projeto `shape-real-app`); a lista de deployments do projeto mostra o commit de cada um.

```
2026-11-27 21:19 (UTC) · commit 50b5d58 · deployment dpl_Gnt8ZchMaKwgdFTTj4JYpb7VWw9v · alias https://shape-real-app.vercel.app · /api/versao conferido: não (o endpoint não existe na M-A: 404) · Claude Code, pela integração da Vercel do projeto · alvo de rollback da rodada 3
2026-11-28 16:07 (UTC) · commit cb53a90 · deployment dpl_HKDfE9UaLQrsC1z4hCEBo7FFfCQY · alias https://shape-real-app.vercel.app · /api/versao conferido: sim · Claude Code, pela integração da Vercel do projeto
2026-11-29 13:57 (UTC) · commit 148293e · deployment dpl_F4gGwwtjXyy2k187A2PL1oJ1uiK5 · alias https://shape-real-app.vercel.app · /api/versao conferido: sim · Claude Code, pela integração da Vercel do projeto · alvo de rollback: dpl_HKDfE9UaLQrsC1z4hCEBo7FFfCQY (cb53a90)
2026-12-04 21:03 (UTC) · commit 233719a · deployment dpl_9xUxUveeN5opxG1U4P3zjTnrHvuY · alias https://shape-real-app.vercel.app · /api/versao conferido: sim · Claude Code, pela integração da Vercel do projeto · alvo de rollback: dpl_F4gGwwtjXyy2k187A2PL1oJ1uiK5 (148293e)
```

Conferência do release cb53a90 (28/11, 16:08–16:30 UTC, MEDIDO no endereço público, medição de uso abortada):
- `/api/versao`: 200, exatamente `{"sha":"cb53a90","at":"2026-11-28T16:08:03.311Z","protocolo":1,"copia":2}`, com
  `cache-control: no-store`.
- `sw.js` publicado com o mesmo sha256 do `public/sw.js` do commit (544b089b…), `VERSION = "v5"`.
- Rodapé da Conta: "Versão cb53a90 · 28/11 · links v1". Política com "Atualizado em 28/11/2026" e a frase do código
  aleatório; nenhum "anônim" na Conta nem na política.
- Rollback: promover o dpl_Gnt8ZchMaKwgdFTTj4JYpb7VWw9v (M-A). Depois dele, `/api/versao` volta a 404. Riscos e
  passos em `rodada3/checklist-release.md`, item 4.

Conferência do release 148293e (29/11, a partir das 13:58 UTC, MEDIDO no endereço público, medição de uso abortada):
- `/api/versao`: 200, exatamente `{"sha":"148293e","at":"2026-11-29T13:57:40.353Z","protocolo":1,"copia":2}`, com
  `cache-control: no-store`.
- `sw.js` publicado com o mesmo sha256 do commit (cd315535…), `VERSION = "v5"`.
- `/inicio`, `/alunos/ver`, `/treinos/ver` e `/fonts/archivo-ptbr-v1.woff2` respondem 200; o manifest abre em `/inicio`.
- Rollback: promover o dpl_HKDfE9UaLQrsC1z4hCEBo7FFfCQY (cb53a90). O cenário de deploy e de volta (cb53a90 → M-B → cb53a90)
  passou no QA final (r3-2 6/6 e rollback 6/6); um aparelho que abriu a M-B guarda as cascas novas no cache, e as rotas
  antigas `/alunos/<id>` e `/treinos/<id>` continuam existindo nos dois builds.

- Roteiros ao vivo (cópias da M-B, guarda de medição): tester3 7/7, questionario 27/27, beta 9/9 (kit e cópia), tester
  10/10, tester2 7/7, pwa 4/4, leitor-de-tela 18/18, restaurar-dois-contextos 15/15, leitor nas telas novas 34/34, CORE
  18/18 no cache do SW, caronas C1–C5 9/9 (58 /ingest lidos aqui, nenhum termo proibido), 0 erros de página. PostHog
  ~3,0 s depois do load; 0 chaves ph_ em /questionario#d=. Rodapé da Conta: "Versão 148293e · 29/11 · links v1".
- LCP ao vivo, R3 (cb53a90) × M-B (148293e), intercalado no mesmo horário (3 rodadas × 3, mediana de 9; Android médio
  emulado): /abrir 2.708 → 2.352 ms (−13%); /questionario 3.080 → 2.352 (−24%); /receber 2.944 → 2.528 (−14%); /entrar
  2.352 → 2.240 (−5%; primeira pintura 2,26 → 0,70 s); / 916 → 904 (−1%); /testar até a lista do personal 3.760 → 3.940
  (+4,8%, dentro do teto de +10%; primeira pintura 2,1 → 0,7 s; é o exemplo baixado sob demanda, "Peso 3" acima).

Conferência do release 233719a (04/12, a partir das 21:03 UTC, MEDIDO no endereço público, medição de uso abortada ou
respondida na máquina; nada chegou ao PostHog):
- `/api/versao`: 200, exatamente `{"sha":"233719a","at":"2026-12-04T21:03:26.590Z","protocolo":1,"copia":2}`, com
  `cache-control: no-store`. `Referrer-Policy: strict-origin` no cabeçalho.
- `sw.js` publicado com o mesmo sha256 do commit (cd315535…, igual ao da M-B), `VERSION = "v5"`.
- Rodapé da Conta: "Versão 233719a · 04/12 · links v1". Política com "Atualizado em 28/11/2026" (não mudou na rodada 4).
- Roteiros das rodadas anteriores: tester3 7/7, questionario 27/27, beta 9/9 (kit e cópia), tester 10/10, tester2 7/7,
  pwa 4/4, leitor-de-tela 18/18, restaurar-dois-contextos 15/15, leitor nas telas novas 34/34, CORE 18/18 no cache do SW,
  caronas 9/9 (35 /ingest lidos aqui, nenhum termo proibido), 0 erros de página. PostHog ~3,0 s depois do load.
- `r4.js` ao vivo: 15 cenários, 264/264 conferências, 0 erros de página. R4-17: 327 endereços sem busca (fora `utm_*`),
  sem "#" e sem id; nenhum corpo com os ids dos dados fictícios; 18 cliques, todos com a posição "0"; o toque na linha do
  Histórico não gera clique automático. Sem `/flags` nem `/array/…/config`; um erro lançado na página vira `$exception`.
  Duas conferências do roteiro esperavam `app_build` "local" (o valor do build local); ao vivo o roteiro passou a
  comparar com o sha publicado, e todo evento do app chegou com `233719a`.
- LCP ao vivo, M-B (148293e) × R4 (233719a), intercalado no mesmo horário (3 rodadas × 3, mediana de 9; Android médio
  emulado): /abrir 2.444 → 2.344 ms (−4,1%); /questionario 2.484 → 2.452 (−1,3%); /receber 2.556 → 2.552 (−0,2%);
  /entrar 2.232 → 2.164 (−3,0%); / 860 → 836 (−2,8%); /testar até a lista do personal 3.752 → 3.924 (+4,6%, dentro do
  teto de +10%; JS até 8 s +9 KB, os textos novos da rodada). JS antes do load igual (±2 KB) em todas.
- Rollback: promover o dpl_F4gGwwtjXyy2k187A2PL1oJ1uiK5 (148293e). O formato dos links ("links v1") e o do armazenamento
  não mudaram; o recado e a troca de exercício são campos opcionais que a M-B ignora (cenário compat 8/8).

## 2026-12-04 · Blog (branch main): sem autores nem revisores inventados

Autorizado pelo dono ("pode mexer na main"). Commit 750f774 na main, empurrado às ~22h UTC de sexta, fora do horário
do bot (seg–qui 09:00 UTC).
- O que saiu: "Dra. Marina Costa" (CRN-4) e "Rafael Andrade" (MTB) como autores de 83 posts, a seção "Quem assina o
  conteúdo" com três pessoas e registros fictícios (CRN, MTB, CREF), "3 nutricionistas revisores", a linha "Revisão
  técnica" e todo "revisado por nutricionistas" (topo, hero, rodapé, meta description). Autor agora é "Equipe Shape
  Real", e o JSON-LD é Organization. O aviso educativo continua.
- Gerador: ai_pipeline.py usa um autor só (`AUTOR`) para todas as categorias; o template não tem mais "Revisão técnica"
  nem o link "Equipe". Conferido com a API trocada por um dublê: o post renderiza com "Equipe Shape Real", e a página
  inicial regenerada pelo pipeline sai idêntica à editada, então o bot não traz nada de volta.
- Não conferido ao vivo: o proxy deste ambiente bloqueia shapereal.com.br e *.netlify.app. O "Vercel failure" no
  commit é antigo (todos os commits da main falham lá, porque a main não tem `app/`) e não toca a produção do app
  (`/api/versao` continua 233719a).
- Link do blog no app (site-chrome.tsx) continua fora. Condição nova para voltar, além de o dono confirmar o domínio
  no ar: os 83 posts mostram ao leitor 530 marcadores "[VERIFICAR FONTE: …]" (1 a 10 por post). O prompt pede ao modelo
  que marque citação incerta, mas nada barra a publicação, e seg–qua o bot publica direto na main.
- Decisão do dono (04/12, depois do commit): nada mais no blog. Não pausar o bot nem mexer no pipeline, nos posts ou nas
  afirmações abaixo; o trabalho segue só no app de acompanhamento. O link do blog no app fica fora.
- Fica com o dono (afirmações sem comprovação no blog, fora do recorte): "+42k leitores/mês", "128 reviews honestos",
  "preços conferidos diariamente pela nossa equipe", "notas baseadas em testes da equipe", "nossa equipe monitora 14
  fontes", "por uma equipe que treina e estuda" (og:description).

## 2026-12-05 · Página inicial no visual "Código das anilhas" (só a página inicial; o app fica para a fase 2)

Pedido do dono: a página estava "muito simples e fraca de design". Respostas dele: público principal = personal; fotos
livres permitidas (não usadas: a barra desenhada fez o papel); marca = só o nome; direção = "Código das anilhas".
- O que mudou: página inicial, cabeçalho e rodapé do site, imagem de pré-visualização do link (opengraph-image.png) e
  a marca escrita (brand.tsx) na fonte de títulos. Padrão registrado em DESIGN.md e .impeccable/design.json.
- Fonte nova: Big Shoulders Display 700–900, OFL, recortada para pt-BR (20,5 KB, sem preload). A marca escrita usa essa
  fonte em todas as telas, então o app também baixa os 20,5 KB na primeira visita. Aceito porque a marca fica igual em
  todo lugar e a fase 2 leva a fonte para as telas do app; a troca é `swap`, não atrasa o primeiro texto.
- Telas do app sem mudança visual nesta etapa (fase 2): BarbellView, `.plate-type`, botões e campos continuam os de
  antes. Dentro da página inicial, o celular de exemplo ainda mostra a barra do app.
- Os números do exemplo (Rafael, supino 100 → 102,5 kg; por lado 25 + 15 → 25 + 15 + 1,25) vêm das funções do app
  (loadIncrement, platesFor), conferidas em barra-hero.test.ts. Sem JavaScript, a página mostra a barra carregada e a
  frase certa.
- Contraste (calculado pela fórmula da WCAG): branco no verde 4,77:1, no azul 6,81:1, no vermelho 5,20:1; iron no
  amarelo 10,24:1. A cor da anilha nunca vai no número sobre o preto: azul ali fica abaixo de 3:1.
- Revisão de acabamento: feita num modo reduzido (sem versões concorrentes; revisor separado, sem o histórico da
  construção). Resultado "pode sair" vale para as correções pontuadas, não é aprovação da página inteira. Dívida que
  fica: números moldados cortados nas emendas das seções; as anilhas de 5 kg (branca) e 20 kg (azul) nunca aparecem na
  barra. Meta de altura (8.000 px a 360) não atingida: 9.374 px (era 10.100).
- LCP ao vivo, produção (233719a) × prévia do redesenho (5c57523), intercalado no mesmo horário (3 rodadas × 3,
  mediana de 9; Android médio emulado): / 832 → 868 ms (+4,3%); /testar até a lista do personal 3.716 → 3.764 (+1,3%);
  /entrar 2.024 → 2.112 (+4,3%). Todos dentro do teto de +10%. JS antes do load igual (±0,5 KB). O evento load ficou
  ~400 ms mais tarde em / e /entrar: a fonte nova disputa a banda de 1,6 Mbps, e a prévia passa pela proteção de
  acesso da Vercel (a produção não); as duas causas não foram separadas.
- Rollback: promover de volta o deployment da 233719a (dpl_9xUxUveeN5opxG1U4P3zjTnrHvuY). Nenhum dado, link ou
  armazenamento mudou.

Publicação e conferência do release ac07b38 (06/12, MEDIDO no endereço público; medição de uso respondida ou abortada
na máquina, nada chegou ao PostHog: zero eventos no dia, conferido no próprio PostHog):
- Antes de publicar, a produção estava fora do ar: o endereço público respondia 402 "DEPLOYMENT_DISABLED" (saldo em
  atraso na conta da Vercel), e a criação de deployment também era recusada. Visto às 14:05 UTC de 06/12; às ~21:30 UTC
  de 05/12 ainda respondia 200. Voltou depois que o dono quitou a fatura; publicado às 16:39 UTC
  (dpl_98naPLZrC4kLMAdyZ4Lx9e8SAcPr). Custo fixo visto na cobrança: Pro (US$ 20/mês) + um assento extra de equipe
  (US$ 20/mês); uso ~US$ 0,25/dia. Lição: cartão válido na Vercel é dependência de produção; sem ele, o app inteiro cai.
- `/api/versao` = `{"sha":"ac07b38",…}`, `cache-control: no-store`. `sw.js` com o mesmo sha256 do commit (cd315535…),
  `VERSION = "v5"`. Rodapé da Conta: "Versão ac07b38 · 06/12 · links v1".
- Página inicial (landing-live.js, 16/16): h1, barra com 102,5 kg (25 + 15 + 1,25) e 105 kg no "+"; sem rolagem lateral
  a 360; ação principal a 613 px e "Treino sozinho" a 729 px (primeira tela de 740); og:image 200, image/png, 23 KB;
  os três botões do topo mandam `landing_cta_clicked` com where "hero" e a porta certa (personal, criar_painel, solo);
  nenhum endereço nos eventos com busca fora de utm_* nem "#"; 0 erros de página.
- Roteiros das rodadas anteriores: tester3 7/7, questionario 27/27, beta-kit 9/9, beta 9/9, tester 10/10, tester2 7/7,
  pwa 4/4, leitor-de-tela 18/18, restaurar-dois-contextos 15/15, leitor nas telas novas 34/34, CORE 18/18 no cache do
  SW, caronas 9/9 (35 /ingest lidos aqui, nenhum termo proibido). PostHog inicia ~3,1 s depois do load.
- `r4.js` ao vivo: 15 cenários, 244/244 (o mesmo total da conferência da R4). Na primeira passada, 5 falhas do roteiro,
  não do app: o sha esperado não foi passado (APP_BUILD; todo evento chegou com ac07b38) e três títulos lidos com
  innerText, que devolve a caixa alta do CSS novo. Com APP_BUILD=ac07b38 e os títulos lidos do texto do HTML
  (textContent, o que leitor de tela e busca leem), 244/244.
- Achado para a fase 2: a barra do app (BarbellView, brand.tsx) anuncia o total com ponto para o leitor de tela
  ("52.5 kg: barra de 20 kg e por lado 15 + 1,25"); deve ser "52,5 kg", como no resto.
- Rollback: promover o dpl_9xUxUveeN5opxG1U4P3zjTnrHvuY (233719a).

## 2026-12-11 · Fase 2 do redesenho: o "Código das anilhas" nas telas do app

**Pedido do dono (11/12):** "visual a gente ainda precisa melhorar, sinto que estamos muito genéricos ainda", com dois
prints do Hoje e da Dieta no computador (menu branco com pílula preta, cartões brancos de borda cinza, botão preto de
largura total, casas tracejadas). "Publica tudo" na mesma mensagem.

**Decisão:** levar o mundo da página inicial para o app, com uma regra nova que só faz sentido no app: **o código dos
treinos**. A letra do treino é a anilha da sua posição na ficha, em ordem de carga (A 25 vermelho, B 20 azul, C 15
amarelo, D 10 verde, E 5 branco, F 1,25 cromado, recomeça no G); treino livre é cromado. A mesma letra tem a mesma cor
em Hoje, Sessão, Fichas, Histórico e no link do aluno. Fonte única: `src/lib/ui/cor-do-treino.ts` (com teste de
contraste da tinta, 4,5:1 ou mais em todas).

O que mudou:
- **Moldura:** menu lateral, cabeçalho e menu de baixo em borracha; item ativo em pílula Amarelo 15.
- **Hoje:** o próximo treino é um campo inteiro na cor do dia, com a letra moldada atrás; título "Treino B — Costas…"
  (sem sobretítulo: "Próximo treino" fica para o leitor de tela, dentro do h2); a semana vira uma barra que recebe uma
  anilha por treino feito, na cor do treino, com casas tracejadas até a meta. Duas colunas a partir de 1024 px, mesma
  ordem do DOM.
- **Painel do personal:** placar azul (anilha de 20) com alunos, quem mandou treino e sem notícias; inicial do aluno em
  plaquinha de borracha e mini-semana em lascas.
- **Dieta:** metas num placar de borracha (calorias em número de placa, barra que divide as calorias das metas entre
  proteína, carboidrato e gordura por 4, 4 e 9 kcal/g, e as três metas em gramas); horário de cada refeição numa
  plaquinha de borracha.
- **Abas de seção** (página do aluno no personal e Evolução): trilho de borracha com a ativa em Amarelo 15.
- **Voz:** `.plate-type` passa de Archivo larga para Big Shoulders 900 em caixa alta; número (`.num`) e unidade
  (`.unidade`) ficam em caixa baixa ("55 kg × 6", "3.020 kcal"). Escala do app documentada no DESIGN.md.
- BarbellView agora anuncia "52,5 kg" (vírgula) ao leitor de tela, achado da conferência de 06/12.

**Ficaram incumbentes, de propósito:** campos de formulário, gráficos da Evolução e o rodapé claro da Sessão (descanso,
avisos, "Finalizar treino"). O rodapé é a parte mais usada entre séries; trocar para escuro exigiria refazer o
descanso, o aviso de pausa e o de rascunho, e medir de novo a leitura. Fica para quando houver uso real para comparar.

**Por que cor por posição e não por grupo muscular:** a posição é estável e já é o que o aluno chama ("hoje é o B"); o
grupo muscular muda de ficha para ficha e criaria duas cores para a mesma letra. O custo: em ficha com mais de seis
treinos a cor repete a partir do G (aceito; fichas de 7 ou mais dias são raras no público do beta).

**Testes:** suíte 176/176 arquivos, 3002/3002. Quatro testes mudaram: três por marcação nova (avatar em plaquinha, texto
da semana para leitor de tela, letra da ficha como anilha com `var(--plate-red)` e o vermelho ainda proibido fora dela) e
um por data: o R3-7 de `workout-draft.test.ts` usava um rascunho de 24/11 e, a partir de 09/12, a pausa passava de 14
dias e virava "retorno" (falha que não tinha a ver com o redesenho); agora roda com o relógio fixo em 27/11.

**Revisão final independente (11/12).** Um revisor separado, sem acesso à conversa do build, leu as 16 capturas (360 e
1280 px), o brief e o DESIGN.md e devolveu "fix" com 8 correções. Aplicadas:
- **Cartões:** a folha de papel erguida sobre o giz (`.folha`, sombra Objeto erguido, sem borda cinza nem filete sob o
  título) no lugar do cartão branco de borda cinza, que era exatamente o padrão que o dono chamou de genérico. 30 lugares
  mais o `Panel`.
- **Tracejado:** saiu dos dias do Hoje (casa de giz; hoje com anel iron) e da barra da semana (vaga só em contorno; com
  fundo giz ela parecia a anilha branca do treino E).
- **Cor que não julga:** "feito" (`done`) passou do verde da anilha de 10 para iron, e o recorde do vermelho para
  borracha, sempre com troféu e palavra. Ao lado da plaquinha azul do B, um selo vermelho lia como "treino A". O botão do
  WhatsApp fica verde (é a marca dele).
- **Personal vê as mesmas letras:** a lista de alunos mostra os treinos da semana como plaquinhas nas cores do aluno
  (`treinosSemana` no resumo, calculado com os treinos já carregados, sem consulta nova) e a inicial vira círculo de
  borracha, para não competir com a letra do treino. O último treino do aluno ganhou a plaquinha.
- **Plaquinha chapada:** sem o brilho e o chanfro por dentro, que imitavam relevo numa peça que o resto do mundo desenha
  chapada.
- **Sem sobretítulo:** a data do Hoje foi para baixo do título; "Metas do dia" no placar da Dieta virou título de verdade.
- **Computador:** a semana desceu para baixo do campo do treino, na coluna da esquerda (eram ~385 px de giz vazio).
- **360 px:** abas da Evolução em grade de 2 colunas (o trilho cortava "VOLUM"); título do Histórico quebra em vez de
  cortar, com o recorde na linha de baixo; nome do recorde no Hoje também quebra.

**Recusado, com motivo:** tirar o "Treinos na semana 2 de 3" (o revisor achou que repete a barra). Ele carrega "· 1
parcial", que a barra não mostra, e a decisão R3-4 trava esse texto em teste. **Dívida anotada:** o azul dos links
(`info-ink` = tinta da anilha de 20) ainda divide matiz com o treino B.

**Conferência antes de publicar (11/12).** Segunda passada do revisor: 7 das 8 correções resolvidas, 1 parcial (inicial
do aluno ainda em plaquinha na página do aluno, semanas sem letras) e 1 regressão (aba solitária na Evolução em 360 px).
As três foram corrigidas e conferidas em captura nova. Suíte 177/177 arquivos, 3004/3004 testes, tsc limpo. Bateria de
roteiros no build final: tester3 7/7, questionário 27/27, beta-kit 9/9, beta 9/9, tester 10/10, tester2 7/7, pwa 4/4,
leitor de tela 18/18, restaurar dois contextos 15/15, leitor telas novas 34/34; r4-ds sem falha em 14 blocos ("compat"
precisa do servidor antigo e roda só na conferência ao vivo). Sem rolagem lateral em nenhuma tela a 360 e 1280 px.

**Velocidade (A/B intercalado, build local, celular emulado 4x CPU e 1,6 Mbps, 9 medições por rota, mediana):** abrir
2260 → 2288 ms (+1,2%), receber 2396 → 2408 (+0,5%), questionário 2332 → 2304 (−1,2%), entrar 2020 → 2020, testar
3484 → 3484, hoje 1816 → 1812 (−0,2%). Dentro do ruído das rodadas anteriores (±2%). JS até o load +0,2 a +3,1 KB.

**No ar (11/12): 0bb551e, dpl_FwikkXGVXMYzFtV4ZV4ECKdNPfWj.** Conferência ao vivo, com a guarda que aborta o envio ao
analytics: rodapé com a versão nova e sem rolagem lateral; PostHog só depois do load (~3 s), sem erro; tester3 7/7,
questionário 27/27, beta-kit 9/9, beta 9/9, tester 10/10, tester2 7/7, pwa 4/4, leitor de tela 18/18, restaurar dois
contextos 15/15, leitor telas novas 34/34, cobertura offline 18/18 rotas; r4-ds 244/244 (com "compat"). Caronas: s1 e
s4–s9 passaram; s2 e s3 falharam só porque comparavam o innerText de títulos que agora ficam em caixa alta por CSS
("PARTE DO TREINO NA CONTA." contra "Parte do treino na conta."). Com a leitura sem a transformação (a mesma correção
do r4-ds), s2 e s3 passaram ao vivo, 34/34, sem erro de página e sem termo proibido no analytics.
Volta, se precisar: dpl_98naPLZrC4kLMAdyZ4Lx9e8SAcPr (ac07b38).

## 2026-12-13 · Redesenho "Chão de academia", fase R1a: o app no piso escuro

Direção aprovada pelo dono em 13/12 ("vamos trabalhar nessa direção", docs/redesenho/direcao.md). Esta fase muda só a
cor do app inteiro; as peças novas (anilha de frente, corpo, barra montada, LED) e as telas redesenhadas vêm nas
fases seguintes.

- **Os tokens mudam de valor, não de nome.** Um bloco `[data-tema="chao"]` em globals.css dá a cada token de papel o
  valor do piso (chalk = chão #15171a, paper = folha #1d2024, iron = tinta #f2f3f1, steel = tinta secundária). Assim
  ~1.000 classes do app viraram juntas, sem codemod. Alternativa recusada: renomear para papéis abstratos (surface,
  ink…) num codemod em 24 mil linhas, com risco alto e ganho só de nome. Os nomes de material ficam com o papel
  descrito no comentário do bloco.
- **Preenchimento invertido vira claro.** Item escolhido e botão principal (bg-iron + text-chalk) passam a ser claros
  com tinta escura no piso, que é o "botão branco" das maquetes.
- **Três superfícies dentro do piso.** `data-surface="dark"` (blocos que já eram escuros) devolve chalk/iron/paper do
  papel, então ficam como estavam; `data-surface="clara"` e `"amarelo"` (campos das anilhas branca, cromada e amarela,
  e as faixas amarelas) devolvem a tinta do papel; `data-surface="light"` (diálogo) continua no piso. O campo das
  anilhas claras deixou de usar "light" (era o mesmo nome do diálogo) e passou a "clara".
- **Tintas fixas novas:** `carvao` (texto no amarelo, no branco e no cromo) e `giz` (texto na borracha), que não viram
  com o tema; e `anel` para os anéis de foco desenhados nos campos (azul no papel, giz no piso).
- **Recorde vira a placa clara** (#f2f3f1 com tinta escura), o inverso do chão, como a borracha era o inverso do
  papel. A maquete tinha a faixa amarela, mas amarelo é o treino C (Regra da Cor que Não Julga).
- **Fica no papel:** a página inicial (decisão R6 em aberto com o dono), a impressão (o bloco é `@media screen`), o
  404 e a tela de erro geral.
- **Contraste medido em teste** (tokens.test.ts, bloco "tema Chão de academia"): 23 pares de texto ≥ 4,5:1 e 10 de
  não-texto ≥ 3:1 no piso; os blocos que devolvem o papel repetem exatamente os valores do @theme.
- Tela de abertura do app instalado (manifest) passou a #15171a, para não piscar claro.

## 2026-12-13 · Redesenho "Chão de academia", fase R1b: as peças (anilha, corpo, LED)

Peças da direção aprovada, ainda sem uso nas telas (entram a partir da R2, pela sessão).

- **Anilha** (`components/pecas/anilha.tsx`): SVG desenhado (aro de borracha, face na cor do treino, cubo de aço, letra
  e peso em relevo). Sem foto e sem arquivo externo: pesa menos que uma imagem e troca de cor por prop. Decorativa
  (`aria-hidden`): letra e peso vão sempre escritos fora dela. `cor-do-treino.ts` ganhou `aro`, o tom escuro da borda
  de cada anilha.
- **Corpo** (`components/pecas/corpo.tsx` + `public/corpo/{fem,mas}-v1.svg`): desenho do react-muscle-highlighter 1.2.0
  (MIT; licença inteira no comentário do arquivo), convertido para um sprite com `<symbol>` frente/costas. Arquivo
  externo referenciado por `<use>`, e não SVG inline, porque o desenho tem ~44 KB (16 KB comprimido): inline entraria
  no HTML de toda tela que o mostra; externo é baixado uma vez e o service worker guarda (cache-first de .svg). Cada
  parte pinta por variável CSS (`--m-<parte>`), que atravessa o `<use>`. O nome leva versão (`-v1`) porque o service
  worker guarda pelo endereço: desenho novo = nome novo.
  - Mapa grupo do app → partes do desenho em `lib/ui/corpo.ts`, com teste: todo exercício da biblioteca que não é
    cardio acende alguma parte; o principal vence o secundário (secundário em meio tom); a vista (frente ou costas) é
    escolhida por voto dos exercícios do treino.
  - Dois defeitos achados na prova visual e travados em teste: (1) `--` dentro de comentário XML invalida o arquivo e
    o navegador descarta tudo sem erro no console; (2) várias partes juntam trechos que começavam com `m` relativo, e
    num `<path>` só o segundo trecho passa a contar do fim do primeiro (o desenho feminino saiu deslocado). O gerador
    agora lê cada comando do path (arcos e números colados inclusive) e abre cada trecho com `M` absoluto; a
    comparação pixel a pixel com o original deu no máximo 18 px de serrilhado de borda por parte.
- **LED** (`components/pecas/led.tsx`): relógio de 7 segmentos com a fonte DSEG7 Classic Bold (OFL, 5 KB,
  `public/fonts`, licença junto). Só para tempo (relógio da sessão e descanso), nunca para carga, que fica na fonte de
  números do app. Os segmentos apagados ("8:88") ficam num span `aria-hidden`; em `::before` entrariam no nome lido
  pelo leitor de tela.

## 2026-12-13 · Redesenho "Chão de academia", fase R2: a tela do treino

A sessão, o descanso, o recorde ao vivo e o fim do treino com as peças da R1b, seguindo as maquetes t02–t05 onde elas
não desfazem uma decisão medida. Função, textos, eventos e privacidade não mudaram.

- **Cabeçalho:** a anilha do dia desenhada (no lugar da letra em bloco), "TREINO B" na voz das anilhas com o título do
  dia ao lado (some abaixo de 360 px, onde sobrava só "C."), relógio do tempo ativo em LED num visor preto, e a
  **trilha**: um segmento por exercício (feito = giz; o aberto na cor do dia, preenchido pelas séries feitas). A trilha
  substitui a barra única de séries e a faixa de 4 px na cor do dia. O volume em kg saiu do cabeçalho abaixo de sm
  (quebrava em 3 linhas a 390 px); o total aparece no fim.
- **Exercício aberto vira o palco:** número na cor do dia, nome grande na voz das anilhas, o corpo com os músculos
  daquele exercício acesos (principal na cor do dia, secundários em meio tom; sem desenho no cardio), e, nos exercícios
  com barra a partir de 20 kg, o cartão da **barra montada** (`pecas/barra.tsx`): a carga da próxima série em número
  grande, a meia barra desenhada e "Barra de 20 · 15 + 1,25 de cada lado" em texto (o desenho é decorativo). A próxima
  série a fazer ganha um contorno na cor do dia ("você está aqui"); o estado continua na caixa ✓.
- **Descanso no campo da cor do dia, com LED,** mas **sem a folha grande da maquete**: ela cobriria a próxima série,
  e a barra baixa do RM-20 existe para a série seguinte caber acima dela, inclusive com o teclado aberto. Fica a barra
  de uma linha, agora na cor da anilha do dia: −15s e +15s discretos na tinta do campo, "Pular" como o botão cheio (o
  mesmo critério do "Começar" no Hoje: inverso nos campos escuros e no amarelo, escuro no branco e no cromo). O texto
  "Descanso / Depois: Série N…" (visível a partir de sm) passou a usar a tinta do campo, porque o cinza `steel` não dá
  contraste no azul. O fim do descanso continua na faixa de atenção de antes.
- **Recorde ao vivo:** a marca na voz das anilhas; a faixa continua a placa clara da R1a.
- **Fim do treino:** abre no campo da cor do dia, com a anilha do treino grande e, só com o treino inteiro feito, o
  carimbo **"PAGO"** (gíria de academia para treino cumprido; decorativo, o título diz o resultado em texto). Treino
  parcial não leva carimbo. Números maiores. Brilho só atrás da anilha: no alto, o branco por cima baixaria o
  contraste do texto branco no verde e no vermelho para menos de 4,5:1.
  - Correção achada na prova: o resumo troca a tela no mesmo endereço e abria na rolagem em que a sessão estava (no meio
    do resumo, sem a abertura), com o foco no "Finalizar", que some. Agora vai ao topo e o foco vai para o título.
- **Teste atualizado** (sessao-academia.b3): a estrutura da barra de descanso continua travada (linha que só quebra
  sem espaço, texto só para o leitor de tela abaixo de sm, ícone só a partir de sm, `role="timer"` com o número
  grande, botões de 44 px), com o LED, a tinta do campo e o campo da cor do dia no lugar das classes antigas.
- **Fora desta fase, de propósito:** o botão "Feita · 52,5 × 6" no rodapé (muda o jeito de marcar a série: pede teste
  com aluno antes), a coluna "última vez" por série (aperta a 320 px), a folha de ± ao tocar no peso, a semana com as
  anilhas no fim e o botão verde do WhatsApp (o botão abre a escolha do envio, não o WhatsApp direto).

**No ar (13/12): 572a7c1 (R1a + R1b + R2), dpl_7RtToWmBFMGmn2RLdUBFenUtuGyi.** Antes, contra o build de produção local:
roteiros antigos 433 conferências sem regressão. Ao vivo, com a guarda que aborta o envio ao analytics: r4-ds 238/239,
caronas 102/102, leitor de tela 18/18, tester 10/10, tester2 7/7, beta 9/9, restaurar dois contextos 15/15, leitor telas
novas 34/34. A única falha, nas duas pontas, é o cenário "compat", que abre links numa cópia da versão antiga (148293e)
na porta 3570 e não foi montada nesta rodada; as duas conferências dele que rodam contra a versão nova passaram. (A
primeira passada ao vivo do r4-ds marcou 3 falhas por falta de `APP_BUILD=572a7c1` no disparo: os eventos levavam o sha
certo; repetida com a variável, só a "compat".) Tela do treino conferida ao vivo a 390 px: LED com a fonte, corpo,
barra montada, descanso no campo azul e fim com o carimbo, sem erro de página.

## 2026-12-13 · Redesenho "Chão de academia", fase R3: o Hoje

O campo do dia do Hoje com as peças da R1b, seguindo a maquete al-t01. Função, textos de aviso, eventos e privacidade
não mudaram; a ordem dos cartões (RM-06) também não.

- **O campo vira a apresentação do treino:** a anilha do dia desenhada ao lado de "TREINO B" e do nome da ficha; o nome
  do treino logo embaixo, em tamanho de placa; à direita, o **corpo do dia** com os músculos do treino acesos na tinta
  do campo (`corpoNoCampo`: pele no meio do caminho entre a face e o aro da anilha; músculos em branco no vermelho, no
  azul e no verde, em carvão no amarelo, no branco e no cromo; secundários em meio tom). A figura tem rótulo para o
  leitor de tela ("Músculos do treino B: costas, bíceps e abdômen", `rotuloDoCorpo`) e some quando nada acende (dia só
  de cardio ou vazio), e aí a letra moldada volta ao fundo. O título continua "Próximo treino: Treino B — Costas…" para
  o leitor de tela; o nome grande ao lado é o mesmo texto, escondido dele.
- **O corpo não empurra o botão:** fica numa coluna fixa, em posição absoluta, na altura do texto. Só em telas com 700
  px ou mais de altura a figura ganha altura mínima e o título cresce. Medido com a faixa da demonstração: o "Começar
  treino" termina em 492 px a 320×568 (menu em 501), 458 a 360×612 e a 375×548 (menu em 481); antes da R3, 509 a
  320×568 e 486 a 375×548, os dois atrás do menu. A saudação ficou numa linha, com a data ao lado.
- **O seletor de dia desce para depois do botão,** com "Escolher dia" escrito: o próximo treino da ficha vem primeiro e
  trocar de dia continua a um toque.
- **"Ver os exercícios" e "Orientações da ficha"** fechados são véus no tom do campo (as duas folhas brancas pesavam
  mais que o botão); abertos, viram folha de papel.
- **Sua semana:** a coluna de hoje diz "Hoje" (o dia da semana fica para o leitor de tela), as casas ficaram mais
  altas e a barra da semana fica centralizada.
- **Fora desta fase:** o cartão "registrado hoje" e o estado sem ficha seguem como na R1a; o recado do personal no
  topo (maquete) muda a ordem decidida na rodada 4 e fica para uma conversa com o dono.

## 2026-12-13 · Redesenho "Chão de academia", fase R3 (cont.): a Evolução abre na Semana

Nova aba **Semana**, a primeira da Evolução (para o aluno e na Evolução do aluno no painel do personal), seguindo a
maquete al-t06. As outras abas não mudaram.

- **O corpo da semana**, de frente e de costas: cada músculo na cor do treino que o trabalhou de segunda a domingo
  (`corpoDaSemana`: principal vence secundário; entre dois iguais, vale o treino mais recente; secundários em meio
  tom). A figura é decorativa; o resumo em texto ("Músculos do treino A: peito, ombros e tríceps; …") vai como legenda
  para o leitor de tela. Só exercícios com série feita contam; exercício fora da biblioteca não acende.
- **A lista da semana:** cada treino com a anilha dele, o nome do dia, quando, os minutos (mesmo texto do Histórico) e
  os recordes, e as séries feitas em número grande. Dias da ficha ativa ainda sem registro na semana aparecem com a
  anilha vazia e "Sem registro nesta semana", sem cor e sem cobrança.
- **Por que primeira:** é a tela que mostra o treino feito como recompensa (o aluno) e a cobertura muscular da semana
  num relance (o personal), e usa a peça do corpo que a R1b preparou. Cargas, medidas, fotos, volume e resumo continuam
  a um toque. A ficha ativa entra na leitura só para dar a cor de cada dia; sem ela, a cor vem da letra do treino.

## 2026-12-13 · Redesenho "Chão de academia", fase R3 (cont.): o /abrir mostra os dias como anilhas

- **O que muda:** no link que o aluno recebe, a linha da ficha deixa de ser "3 treinos: A, B, C" e passa a mostrar as
  plaquinhas coloridas de cada dia (as mesmas cores do Hoje e da sessão), seguidas de "3 treinos". As letras continuam
  em texto para o leitor de tela; as plaquinhas são decorativas. O esqueleto reserva a altura nova (sem salto de layout).
- **O que fica de fora, e por quê:** a maquete tinha cartões de dia com o corpo aceso. Eles empurram o "Salvar no meu
  celular" para baixo da dobra a 360×667, e esse botão é a única conversão da tela (M-B).
- **Plaquinhas de 24 px, não 32:** com 32 px o roteiro decisao1 (recado de 280 caracteres a 320×667) pegou o "Salvar"
  a 669 de 667. Com 24 px a linha cresce 8 px e o roteiro passa. Medido ao vivo, sem recado: base do "Salvar" a 619 de
  667 (antes 611) e 586 de 844 (antes 578). A 320×568 o botão já ficava abaixo da dobra antes (651, agora 659); o grupo
  é pequeno e fica anotado, sem mexer agora.
- **Sem custo de pacote:** as cores vêm de `cor-do-treino.ts`; o /abrir continua sem `progression.ts` e sem a base de
  exercícios (teste de grafo).

**No ar (13/12): 5b27fc3 (R3: Hoje, Semana na Evolução e /abrir), dpl_Hk5y7EJKnENSWZCk6H6p7zLdv6gz.** Conferida ao vivo,
com a guarda e APP_BUILD=5b27fc3: r4-ds 238 ok (a única falha é "compat", que precisa da cópia da versão antiga numa
porta local; é ambiente, como na R2), caronas 102, leitor de tela 18, tester 10, tester2 7, beta 9, restaurar 15, telas
novas 34. "Começar treino" acima do menu nas oito medidas (320×568, 360×612, 375×548 e 390×844, com e sem a faixa da
ficha). Evolução sem rolagem lateral a 390 e sem erro de página.
