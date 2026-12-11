# Estudo visual: por que o Shape Real ainda parece genérico (12/12/2026)

Estudo, não implementação: nada do app mudou. O objetivo é decidir a próxima rodada do visual com dados. Esta análise deve ser cruzada com o estudo que o dono está rodando em paralelo.

**Legenda.** MEDIDO = conferido no app no ar ou no código. VERIFICADO = lido numa fonte (link na seção 4). HIPÓTESE = julgamento, com o nível de confiança.

## Em uma frase

As fases 1 e 2 acertaram a **casca**: o cabeçalho, o menu, a primeira tela de Hoje e da página inicial. O **miolo** de quase todas as telas, porém, continua sendo cartão branco sobre cinza e formulário. Os **momentos que fazem um app parecer plataforma** também não foram desenhados: receber a ficha, descansar, bater recorde, terminar o treino, fechar a semana e mandar o treino ao personal.

## 1. O que foi medido

- **Telas do app no ar** (versão 0bb551e, a de produção), em celular de 390 × 844 e computador de 1280 × 800:
  - página inicial, /testar e /inicio;
  - painel do personal: lista de alunos, página do aluno, envio da ficha, modelos e conta;
  - link do aluno (/abrir) e o Hoje que vem depois dele;
  - demonstração do aluno: Hoje, Sessão, Fichas, Histórico, Evolução, Dieta e Conta;
  - momentos do treino: série marcada com descanso, exercício completo, finalizar e resumo.

  Medição bloqueada durante as capturas, com a mesma guarda das conferências ao vivo.
- **Cobertura de cor por área:** a porcentagem de pixels de cada tela em cor de anilha, papel, giz ou escuro. A primeira tela e o resto da página foram medidos separadamente.
- **Detector de padrões de design** sobre `src/app` e `src/components`: 40 avisos, todos de tamanho de fonte fora da escala do DESIGN.md. Nenhum dos vícios clássicos apareceu: texto em degradê, vidro, grade de cartões com ícone, neon. O genérico aqui não é "cara de IA"; é estrutural.
- **Metadados de prévia do WhatsApp** de cada rota que o app manda por link.

## 2. Diagnóstico: sete achados

### 2.1 Casca forte, miolo genérico (MEDIDO)

| Tela (celular) | Cor de anilha na 1ª tela | Cor de anilha rolando | Papel + giz rolando |
|---|---|---|---|
| Página inicial | 8% (é a borracha preta) | **27%** | 42% |
| Hoje | **33%** | 1% | 77% |
| Lista de alunos | 13% | 2% | 77% |
| Página do aluno (personal) | 2% | 1% | 77% |
| Histórico | 2% | 3% | 71% |
| Evolução | 3% | 0% | 74% |
| Dieta | 1% (o placar é borracha) | 2% | 71% |
| Sessão | **1%** | 0% | 77% |
| Link do aluno (/abrir) | **0%** | (cabe numa tela) | 73% |

Só duas telas do app carregam o mundo das anilhas, e só na primeira dobra. Fora disso, de 70% a 80% da área é papel e giz, com listas de cartões brancos iguais. A página do aluno, que é a tela mais importante do personal, empilha nove cartões (próximos passos, treinos recebidos, último treino, ficha ativa, medidas, relatório…). O Histórico repete o mesmo cartão semana após semana. A Evolução usa o gráfico de linha com preenchimento cinza que qualquer biblioteca entrega.

**Por que importa:** o personal vê a página do aluno todo dia, e o aluno vê a Sessão três vezes por semana. É ali que a identidade precisa morar, não só na primeira tela.

### 2.2 Os momentos de pico não têm desenho (MEDIDO)

A regra do pico e do fim diz que a lembrança de uma experiência vem do momento mais intenso e do final. Hoje, todos os picos são telas comuns:

| Momento | Como está | O que se perde |
|---|---|---|
| Aluno recebe a ficha (/abrir) | Título, um cartão branco com três linhas e um botão preto, sobre giz. 0% de cor. | É a primeira impressão do aluno e o "unboxing" do trabalho do personal. |
| Série marcada | O quadrado vira ✓ preto. | O gesto mais repetido do app não tem resposta visual. O celular já vibra no Android. |
| Descanso | Uma faixa branca fina embaixo, com "1:30 −15s +15s Pular". | São 90 segundos olhando a tela: o maior tempo de atenção do app. |
| Recorde | Vibração mais longa, uma linha com troféu no rodapé e um selo de troféu de 20 px no ✓ da série (código da Sessão). | O momento mais compartilhável do treino cabe num selo. |
| Fim do treino | Tela escura com três números, notas de "Péssimo" a "Ótimo", anotação e "Concluir". Quando há recorde, a lista entra com animação de carimbo. | O treino termina num formulário. Não aparece a letra do treino, nem a barra, nem algo para compartilhar. |
| Personal envia a ficha | Diálogo padrão com botão verde do WhatsApp. | A prévia do link no WhatsApp está errada (ver 2.4). |
| Semana fechada | Nada acontece. | Um ritual semanal que fideliza (ver seção 4). |

### 2.3 A assinatura some onde ela mais importa (MEDIDO)

A barra carregada com a conta real de anilhas é a assinatura da página inicial ("Anilhas por lado: digite 82,5 kg e veja o que colocar em cada lado"). Na Sessão, onde essa conta serve de verdade, a barra aparece pequena, no fim do cartão de exercícios com barra, abaixo da dobra (`sessao/page.tsx`, BarbellView). A proposta de carga ("Manter 55 kg: faltaram 9 reps para fechar 3×12") é só texto. A Barra da semana existe no Hoje, mas pequena, dentro de um cartão branco.

### 2.4 A prévia do link no WhatsApp fala com a pessoa errada (MEDIDO)

/abrir, /questionario e /receber usam a mesma prévia da página inicial: "Shape Real — cada aluno, cada carga, num painel só · Ficha de treino para personal… Grátis no beta". O aluno que recebe a ficha vê uma propaganda para personal. O personal que recebe os treinos de volta vê a mesma propaganda. É o visual mais visto do produto, porque aparece em todo envio, e hoje é genérico e está no alvo errado.

**Limite técnico:** os dados do link ficam depois do `#d=` e nunca chegam ao servidor, por desenho de privacidade. Por isso dá para ter uma **prévia por rota** ("Sua ficha de treino chegou", "Treino registrado"), mas não uma prévia com o nome do aluno ou do personal. A pesquisa sugeriu uma prévia por aluno, o que não é possível no beta sem conta. Com contas na nuvem passa a ser possível, mas exige decidir o que pode aparecer numa imagem pública.

### 2.5 O personal chega e não vê o painel (MEDIDO)

O botão principal da página inicial leva a /testar. No celular, o primeiro aluno de exemplo aparece a **1.544 px**, quase duas telas abaixo. Acima dele há duas caixas de instruções ("Você está no painel do personal" com três passos e "Conte em 5 toques…") e só então o placar azul. A prova do produto, o painel funcionando, fica enterrada sob texto. Isso pesa em conversão: é a etapa "Testou" do funil do piloto.

### 2.6 A página inicial ainda mostra o app antigo (MEDIDO)

O celular desenhado no campo amarelo tem checks verdes e um selo vermelho de "Sugestão: subir para 52,5 kg". O painel desenhado no campo azul usa bolinhas verdes para os dias treinados. O app real, desde a fase 2, marca "feito" em iron e usa as plaquinhas com a letra e a cor de cada treino. Além disso, a metade de baixo da página (Evolução, Dieta, Planos, Perguntas) volta ao padrão branco de SaaS: gráfico de linha cinza, caixa de texto, três cartões de preço com ✓ e lista sanfonada. No computador, a barra da primeira dobra fica pequena e alta, com muito preto vazio embaixo do texto.

### 2.7 Ritmo repetido e voz saturada (HIPÓTESE, confiança média)

- Toda tela do app abre igual: título enorme em caixa alta, parágrafo cinza explicando a tela e um botão preto. O parágrafo ("Cada treino com séries, cargas e repetições") ajuda no primeiro dia e vira ruído no décimo, ocupando uns 120 px da primeira tela do celular.
- A Big Shoulders em caixa alta aparece em títulos, abas, números e letras, então nada se destaca de tanto que tudo grita.
- Os ícones são os genéricos da biblioteca (troféu, ampulheta, relógio, prancheta).
- Não há presença do personal: o produto é sobre a relação entre personal e aluno, mas o personal aparece só como "ficha de Camila Duarte" em letra miúda.

## 3. Riscos que este estudo levantou

1. **Associação com a Smart Fit** (HIPÓTESE, confiança média, vale testar).
   - A identidade da Smart Fit é amarelo e preto, e a pesquisa encontrou um rebrand de setembro/2026 com fonte própria condensada, a "Smart Fit Muscle Display".
   - O nosso app tem moldura preta com o item ativo em pílula amarela, e a página abre com fundo preto, botão amarelo e título condensado em caixa alta.
   - No Brasil, academia + amarelo + preto pode ler "Smart Fit".
   - **Como testar:** no piloto, perguntar a 3–5 personais "isso lembra alguma marca?" antes de mostrar o nome. Se lembrar, o item ativo do menu deixa de ser amarelo (por exemplo, giz com tinta iron) e o amarelo volta a ser só uma anilha entre seis.
2. **A barra sozinha não é exclusiva** (VERIFICADO). Apps de calculadora de anilhas já desenham barra em escala com as cores de competição. O que é nosso é a barra como **espinha do sistema inteiro**: a letra do treino, a semana, o recorde, a prévia e a imagem para compartilhar. Desenhar a barra numa tela a mais não basta.
3. **Dados de saúde numa imagem compartilhável.** Um cartão de treino para stories não pode levar medidas, peso corporal, dor ou dieta, e o conteúdo deve ser escolhido pelo aluno. Carga e repetições são dados de treino; mesmo assim, o compartilhamento é sempre opcional.

## 4. O que os melhores fazem (pesquisa de referências)

**Limitação:** a rede bloqueou a leitura direta das páginas. O VERIFICADO abaixo vem de trechos das páginas citadas, não de capturas de tela.

**A categoria do personal é genérica por desenho** (VERIFICADO): Trainerize, PT Distinction, My PT Hub e Kahunas vendem "sua marca" como logo e cor aplicados num modelo neutro. MFIT, Tecnofit e Nexur vendem a biblioteca de exercícios ("1.800 vídeos") e um app do aluno que é uma lista com vídeo e cronômetro. O único lado do aluno que dá vontade de usar é o do Hevy Coach, porque o aluno usa o app do Hevy, com medalhas de recorde e imagens para compartilhar. **Leitura** (HIPÓTESE, confiança alta): ter opinião visual própria é a abertura, porque todo mundo oferece trocar a cor.

**Movimentos-assinatura que se transferem** (VERIFICADO):

| Produto | Movimento | Lição para nós |
|---|---|---|
| Hevy | Faixa de recorde ao marcar a série que bate o recorde; medalha na série e no treino salvo; imagens para compartilhar geradas ao terminar, inclusive em fundo **transparente** para pôr sobre uma selfie; volume posto em perspectiva ("é como levantar um caminhão"). **31% dos compartilhamentos vão para stories; +42% em 8 semanas** depois da integração. | O recorde e o fim do treino são os momentos de compartilhar. |
| Strava | Adesivo transparente com os números e o traçado do percurso; retrospectiva anual com "o dado como herói", 2,6 milhões de compartilhamentos. | Um objeto compartilhável que só esse produto consegue fazer. |
| Whoop | Escala própria (esforço de 0 a 21) e cores com significado fixo; avaliação semanal toda segunda-feira. | Ritual semanal e um visual que significa uma coisa só. |
| Gentler Streak | A "trilha" de atividade como visual-assinatura; descanso não quebra a sequência. Prêmio de design da Apple em 2024. | Constância sem culpa. |
| Apple (anéis) | Regras rígidas: os anéis nunca representam outro dado e nunca viram decoração. | Proteger a assinatura como marca registrada. |
| Alpha Progression | Propõe carga e repetições antes de cada série, de acordo com as anilhas que existem; se o salto for grande demais, propõe mais repetições. | É o paralelo mais próximo da nossa proposta de carga, mostrado de forma física. |
| MacroFactor | O gráfico muda de forma conforme o objetivo; a leitura bruta fica clara e a tendência forte. | Gráfico próprio em vez do padrão da biblioteca. |

**Brasil** (VERIFICADO):
- A ficha brasileira já é organizada por letras: A/B/C, "ABC sequencial". As letras com a cor da anilha casam com o jeito de pensar do personal, o que é uma vantagem real.
- "Tá pago" é a gíria central da academia (em 2021, sem Instagram, as academias de Vitória esvaziaram). Mas TotalPass e Smart Fit já usaram a frase em campanha: só vale numa forma que seja claramente nossa.
- O GymRats teve 93% das visitas vindas do Brasil e espalha grupos por link no WhatsApp: o canal viral é o mesmo nosso.
- **Prévia do WhatsApp:** imagem com menos de 600 KB (relatos de falha acima de ~300 KB), largura mínima de 300 px e proporção até 4:1.
- O iPhone não vibra pela web (sem `navigator.vibrate`): a vibração é um extra, nunca o único sinal.
- Compartilhar imagem usa a Web Share API com `canShare()` e, quando não houver, baixa o arquivo.

## 5. Três direções para a próxima rodada

| | A. Momentos | B. Miolo de anilha | C. Assinatura do personal |
|---|---|---|---|
| **O que é** | Desenhar os 7 picos da seção 2.2 dentro do mundo atual. | Levar o sistema para dentro das listas: o histórico como barras por semana, a evolução como escada de anilhas, cada linha da sessão como faixa da anilha. | O que o aluno recebe carrega o personal como autor: nome e CREF moldados na anilha, o recado dele, a prévia do link. |
| **Impacto** | Alto: é o que faz lembrar, compartilhar e voltar. | Médio-alto: tira a cara de lista de SaaS. | Alto para o comprador: o personal parece premium para os alunos dele. |
| **Esforço** | M (2 a 3 entregas pequenas) | L (mexe em telas grandes) | S a M |
| **Risco** | Exagerar no confete. Regra: a celebração é feita do material do sistema (anilha, barra, carimbo), nunca de confete genérico. | Perder a leitura rápida entre as séries. Regra: medir o tempo de leitura antes de trocar a forma. | Virar um modelo de trocar a cor. Regra: o personal assina, a cor de anilha não muda. |

**Recomendação:** **A primeiro, com C junto, e B por partes depois.**
- A e C atacam as duas metas do piloto ao mesmo tempo: o personal ativar (painel primeiro, prévia certa, envio bonito) e o aluno pegar o hábito (descanso, recorde, fim do treino, semana).
- B é a maior e a mais arriscada para a leitura entre as séries: entra tela por tela, começando pelo Histórico e pela Evolução, que não são usados com pressa.

## 6. Pacote priorizado

Esforço: S até 1 dia, M de 2 a 4 dias, L mais de uma semana. A medida de sucesso usa os eventos que já existem no PostHog.

| # | Item | Onde | Por que | Esforço | Como medir |
|---|---|---|---|---|---|
| 1 | **Prévia de link por rota**: "Sua ficha chegou" com as letras como anilhas; "Treino registrado" com a barra; "Questionário do seu personal". Imagem com menos de 300 KB. | /abrir, /receber, /questionario | O visual mais visto do produto está no alvo errado (2.4). | S | taxa de `ficha_link_opened` por `ficha_link_sent` |
| 2 | **Painel primeiro no /testar**: alunos de exemplo e placar na primeira tela; instruções recolhidas numa linha. | /testar | A prova do produto está a 1.544 px (2.5). | S | `landing_cta_clicked` → `student_created` |
| 3 | **Chegada da ficha**: /abrir vira um campo inteiro na cor do treino A, com as letras da ficha como plaquinhas, o nome do personal "moldado" e o recado dele. | /abrir | É a primeira impressão do aluno (2.2). | S–M | `ficha_link_opened` → salvar → 1º `workout_completed` |
| 4 | **Descanso em tela cheia**: campo na cor do treino com a contagem em numeral gigante, a próxima série ("55 kg × 9") e as anilhas por lado na barra. | Sessão | 90 s de atenção hoje gastos numa faixa branca (2.2, 2.3). | M | treinos completos por iniciados; tempo de descanso respeitado |
| 5 | **Recorde ao vivo**: ao marcar a série que bate o recorde, uma faixa na cor do treino entra com a carga em numeral, e a anilha nova desliza na barra. Fica a marca de recorde na série e no histórico. Recorde de série separado de recorde real, como no Hevy. | Sessão, Histórico | O momento mais compartilhável (2.2). Feito de anilha, não de confete. | S–M | recordes vistos; compartilhamentos (item 6) |
| 6 | **Fim do treino como capa**: a letra do treino em campo inteiro, o carimbo "TREINO B · PAGO" (forma nossa da gíria), os recordes do dia, o volume em anilhas ("6.330 kg = 253 anilhas de 25", contado por função testada) e a nota em uma linha. **Cartão para stories e WhatsApp** (9:16 e 1:1, com versão transparente), opcional e sem dado de saúde. | Fim da Sessão | Hoje o pico termina num formulário. Stories são o canal de compartilhamento (31% no Hevy). | M–L | evento novo de compartilhar, sem conteúdo; envio ao personal |
| 7 | **Página inicial em dia**: trocar os desenhos pelo app real (iron, plaquinhas) e refazer a metade de baixo no mundo das anilhas; no computador, barra maior e sem preto vazio. | Página inicial | Promete um app que não é mais assim (2.6). | M | rolagem até Planos; clique nos botões |
| 8 | **Barra da semana como assinatura protegida**: maior no Hoje, uma por aluno na lista do personal, regra escrita no DESIGN.md (só significa "treinos da semana"). Semana fechada ganha um momento curto, e descanso planejado nunca é falha. | Hoje, lista de alunos | Já existe e é nossa; falta escala e regra (2.3). | S–M | semanas fechadas por aluno |
| 9 | **Boletim de segunda**: para o aluno, 3 cartões (semana, recordes, próxima carga); para o personal, quem treinou, quem travou, quem bateu recorde. | Hoje (segunda), painel | O ritual semanal fideliza (Whoop). | M | retorno na semana seguinte |
| 10 | **Histórico como diário de barras**: cada semana é uma barra com uma anilha por treino; abre o detalhe ao tocar. | Histórico | Tira o cartão repetido (2.1). | M | (qualitativo) |
| 11 | **Evolução com gráfico próprio**: a carga de cada exercício como escada de anilhas no tempo, com a leitura clara e a tendência forte, no estilo do MacroFactor. | Evolução | Hoje é o gráfico padrão (2.1). | M–L | visitas à Evolução por aluno ativo |
| 12 | **Respiro no ritmo**: o parágrafo explicativo de cada tela aparece só nas primeiras visitas; menos caixa alta fora de títulos e números. | Todas as telas do app | Voz saturada (2.7). | S | (qualitativo) |
| 13 | **Teste da Smart Fit** no piloto e, se confirmar, item ativo do menu sem amarelo. | Moldura do app, página inicial | Risco de marca (seção 3). | S | respostas do piloto |

**Primeira entrega sugerida:** itens 1, 2 e 3. São pequenos, mexem nas duas portas do funil do piloto e não tocam nos formulários usados entre as séries. **Segunda:** itens 4, 5 e 6, os momentos do treino. **Depois:** 7 e 8, e por fim 9 a 12.

## 7. O que não fazer

- **Trocar a cor como "marca do personal"** (Trainerize, PT Distinction). Transforma o produto em modelo.
- **Vender a biblioteca de exercícios** ou fazer do app do aluno uma lista de vídeos com cronômetro (MFIT, Tecnofit, Nexur).
- **Painel de cartões de indicador com gráfico de linha recolorido**, e encolher a letra quando o treino começa (a reclamação dos próprios usuários do Trainerize).
- **Sequência diária com fogo e texto de culpa**, armário de medalhas arbitrárias, confete.
- **Clichês emprestados:** o mapa do corpo com músculos em calor (Fitbod e cópias), o story preto com verde neon e "tá pago" dos modelos do Canva, a foto de atleta com neon (já recusada no DESIGN.md).

## 8. Perguntas em aberto

1. O estudo do dono aponta para a mesma causa (miolo e momentos) ou para outra (marca, fotos, ilustração)? Onde os dois discordarem, testar no piloto em vez de decidir no gosto.
2. Fotos: o PRODUCT.md permite banco de imagens com licença comercial até termos fotos próprias. Este estudo não recomenda foto no app; na página inicial, uma foto do **uso real** (o celular na mão, na academia, sem atleta posando) poderia dar calor humano sem cair no clichê. Vale decidir junto.
3. O carimbo "PAGO": combina com a voz que o dono quer, ou é gíria demais para o personal que cobra caro?
4. A associação com a Smart Fit é real? Só os personais do piloto respondem isso.
