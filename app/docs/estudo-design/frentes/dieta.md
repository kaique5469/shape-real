# Dieta no Shape Real: o que ela deve ser agora

Estudo de 11/12/2026, só leitura (nada foi alterado em `/home/user/shape-real`).

**Marcas usadas.** Cada afirmação relevante leva uma marca:
- **MEDIDO**: vi ou medi nesta rodada, no código, no site no ar (modo demonstração, com a guarda) ou em pesquisa com fonte;
- **ESTIMADO**: conta ou ordem de grandeza minha;
- **HIPÓTESE**: palpite que precisa de teste, de dado de uso ou de parecer.

Fatos de concorrentes que vêm da memória ou do PDF do dono, sem conferência, estão marcados assim.

**Material de apoio:**
- capturas do app atual: `out/dieta-shots/` (roteiros `roteiro.js` e `roteiro2.js`, rodados com `guarda.js` e `BLOCK_INGEST=1`, só nas demonstrações);
- medição do leitor de texto: `out/dieta-shots/medir/medir.ts`;
- protótipo das telas propostas a 390 px: `out/dieta-mock/telas.html`, com os PNGs em `out/dieta-mock/png/` gerados por `render.js`.

Nomes de pessoas são os fictícios da demonstração ("Rafael", "Camila", "Juliana Prado", "Beatriz Lima", "Marcos Antunes"). "Ana Souza", a nutricionista do protótipo, também é inventada.

---

## 1. Resumo

1. A aba Dieta de hoje é um **editor de plano alimentar**: cardápio individual em gramas, metas de kcal e macros, cardápio automático, "Gerar com IA". Ela é oferecida **ao personal, para cada aluno**, e a demonstração ensina esse fluxo (MEDIDO). No Brasil, isso é o núcleo do que a Lei 8.234/1991 e o CFN tratam como atividade privativa do nutricionista (MEDIDO quanto ao texto da lei; HIPÓTESE jurídica quanto ao enquadramento do app). É o maior risco desta frente e vem antes de qualquer polimento.
2. O app **não registra o que a pessoa comeu**: o texto de "Conferir o que comi" é analisado e descartado (MEDIDO). Por isso não existe "repetir refeição", "favoritos" nem "o que já comi hoje", justamente o uso de todo dia.
3. O conferidor dá **conselhos com quantidade, e errados**. Uma refeição foi comparada com a meta do dia inteiro e veio "Faltam cerca de 115 g de proteína… 360 g de frango, 5 scoops de whey ou 18 ovos" e "Calorias 84% abaixo da meta… falta comida para treinar" (MEDIDO). Isso é ruim como produto e tem cara de prescrição.
4. **Proposta para agora, em três peças:**
   - (a) tirar do personal o editor de cardápio e trocar por "Plano do nutricionista" (registro, com nome) mais "Orientações gerais";
   - (b) criar o registro "Comida de hoje" para o aluno e para quem treina sozinho, com "Comi o do plano" em 1 toque, "Repetir ontem", "Favoritas", recentes com a última porção e porção caseira;
   - (c) no Hoje, trocar o cartão estático de metas (~150 px, os mesmos números todo dia, MEDIDO) por **uma linha de 56 px**: "Almoço · registrar / Hoje: 570 de 1.650 kcal".
5. Isso reabre duas decisões registradas: a rejeição do diário (DECISIONS 23/11) e a Decisão 2 da Rodada 4 (cardápio automático). Precisa de entrada nova no `DECISIONS.md` e da palavra do dono.
6. Também entram: correções pequenas (vírgula decimal no seletor, "marmita" contada em dobro) e mais de uma medida caseira por alimento (escumadeira, copo americano, colher cheia ou rasa). Foto, voz, código de barras e IA ficam para depois, como atalhos editáveis.

---

## 2. O que existe hoje (MEDIDO, salvo indicação)

### 2.1 Aluno e quem treina sozinho (`/dieta`)

- Página `src/app/(painel)/dieta/page.tsx`. O sub diz "Seu cardápio e as metas do dia. Você também pode conferir o que comeu." O conteúdo é `<DietView owner={user!} mode="self" />` (`src/components/views/diet-view.tsx`, 1.898 linhas).
- No aluno de demonstração "Rafael", a 390 px, a página tem **~2.780 px de altura**. Posições (y):

  | Bloco | y |
  |---|---|
  | título "Dieta" | 148 |
  | Metas | 278 |
  | Cardápio | 491 |
  | "Conferir o que comi" | 2.199 |
  | "Compartilhar" | 2.486 |

- O placar (`PlacarDaDieta`, em `src/components/views/diet-read.tsx`) é borracha de ponta a ponta. Mostra 3.020 kcal / 163 g / 428 g / 73 g e uma barra fina colorida por macro (`COR_MACRO`: proteína `--plate-yellow`, carbo `--plate-white`, gordura `--plate-chrome`).
- Cardápio do almoço do Rafael: "Arroz branco cozido — 380 g (8½ colheres de servir)" e "Peito de frango grelhado — 80 g". Captura em `cel-30`/`cel-34` do estudo anterior.
- Para pôr **um** alimento no cardápio são ~7 passos: Editar dieta → Adicionar alimento → digitar → tocar o alimento → tocar a porção → Adicionar → Salvar dieta (capturas `cel-a2`…`cel-a5`). E isso edita o **plano**; não registra o que se comeu.
- Na edição, dois alvos têm 36 px de altura: "Montar outro automático" (206×36) e "Adicionar refeição" (165×36), abaixo dos 44 px. Na leitura, nenhum alvo ficou abaixo de 44 px.

### 2.2 Personal (aba Dieta do aluno, `?aba=dieta`)

- Em `src/components/aluno/aluno-pagina.tsx` (l. 320), a aba renderiza `<DietView owner={student} mode="coach" …/>`.
- Os três alunos da demonstração "Camila" têm cardápio completo em gramas ("Cardápio base"), metas (2.150 / 2.970 / 1.650 kcal), "Gasto diário estimado de X", "Editar metas" e "Montar outro automático". Páginas de 3.471 / 3.714 / 3.414 px (capturas `cel-p1..p3-aba-dieta.png`, `crop-p3-top.png`). Quem cria esses cardápios é `src/lib/data/demo.ts:216`, que chama `buildDietTemplate(...)` com `createdBy: coachId`.
- O nome padrão é "Plano alimentar de {aluno}" (`diet-view.tsx:303` e `:339`).
- O aviso de CRN diz: "Prescrição de dieta individualizada é atividade do nutricionista (CRN). Use este espaço para metas e orientações gerais, ou em parceria com o nutricionista do aluno." Ele **fecha com X** e fica fechado para sempre (`CRN_KEY = "sr:crn"`, `diet-view.tsx:47` e `:507`).
- "Montar cardápio automático" / "Gerar cardápio com IA" (`diet-view.tsx:586`, `:676`, `:877`) aparecem para o personal.
- `work-style.ts` dá ao personal três jeitos de lidar com alimentação. Nenhum deles é "monto dieta": o comentário da l. 153 diz "Não existe a opção 'monto dieta' (CFN)". A ferramenta, porém, monta.
- `PRODUCT.md:11` descreve o trabalho do personal como "build each student's workout plan (ficha) **and diet**".

### 2.3 Hoje

- `src/app/(painel)/hoje/page.tsx:683–704`: o Panel "Dieta" tem o link "Abrir dieta" e `<TargetsList targets={targets} compact />`. Os números vêm de `data.diet?.targets ?? targetsForProfile(user!)` (l. 136).
- No Rafael, o painel fica perto do y 1.376 numa página de 1.730 px, com ~150 px de altura, e mostra kcal 3.020 · proteína 163 g · carbo 428 g · gordura 73 g. **É igual todo dia**: não diz o que fazer agora.

### 2.4 Leitor de texto e base de alimentos

- `src/lib/domain/foods.ts`: **241 alimentos**. A TACO 4ª ed. é a fonte principal; USDA e média de rótulos completam; as medidas caseiras vêm de IBGE/Pinheiro. Cada alimento tem **uma só** `unit {label, g}`. Contagem dos rótulos: unidade 62, colher de sopa 30, colher de servir 27, fatia 24, copo 13, xícara 8, e outros.
- Medição do leitor (`nutrition.ts`; roteiro em `out/dieta-shots/medir/medir.ts`):

| Entrada | Resultado do app | Comentário |
|---|---|---|
| "2 escumadeiras de arroz" | 90 g | escumadeira não existe em `UNIT_PATTERNS` (l. 131–147); caiu na unidade do arroz (colher de servir, 45 g) sem avisar |
| "1 copo americano de leite" | 200 g | copo genérico de 200 g (`GENERIC_UNIT_G`, l. 160–161); o copo americano tem 190 ml até a borda ([Nadir, catálogo](https://nadirfigueiredo.com.br/wp-content/themes/nadir/pdfs/Catalogo_CopoAmericano_bx.pdf)) e é servido abaixo disso |
| "2 colheres de sopa cheias de arroz" / "rasas" | 46 g nos dois casos | `cheia`/`rasa` são aceitas e ignoradas (l. 136) |
| "1 concha de feijão" | 86 g | ok (TACO/IBGE) |
| "1 fatia de pão de forma" / "1 pão francês" | 25 g / 50 g | ok |
| "marmita de arroz feijão e frango" | Prato feito 500 g (675 kcal) **+** Peito de frango 120 g (191 kcal) | **conta em dobro**: "marmita" é alias de `prato_feito` (`foods.ts:210`) e os componentes também são lidos |

- Os conselhos (`analyzeDiet`, `nutrition.ts:569–615`) incluem:
  - "Faltam cerca de X g de proteína… Equivale a N g de frango grelhado, N scoops de whey ou N ovos." (l. 589);
  - "Reduza primeiro as porções de carboidrato ou gordura." (l. 594);
  - "…falta comida para treinar e recuperar bem" (l. 595);
  - "Distribua a proteína: pelo menos 20 g em três refeições do dia." (l. 601);
  - "Inclua no almoço e no jantar" (l. 605);
  - "Proteína acima de 3 g/kg não traz ganho extra; troque parte por carboidrato." (l. 613).
- **Separador decimal**: o seletor de alimento mostra números crus do JS ("P 13.3 g", "proteína 6.7 g") em `diet-view.tsx:1356`, `:1377` e `:1406` (captura `cel-a4`/`cel-a5`). O resto do app usa vírgula.
- A busca "ovo" lista primeiro "Ovo frito" e só depois "Ovo cozido" (captura `cel-a4`).
- HIPÓTESE: o horário "12:30 PM" visto atrás do diálogo vem do locale do navegador headless, não do app.

### 2.5 Decisões já tomadas que esta frente toca

| Decisão | O que diz | Onde |
|---|---|---|
| Diário e abas "Meu plano/Diário" ficam de fora | "a próxima refeição (com tolerância de 30 min) vem depois, com dado de uso" | `app/DECISIONS.md`, 23/11 e l. 60, 1001 |
| Motivo das abas | "Sem diário, a 2ª aba ficaria vazia" | scratchpad `anamnese/spec-ux.md` l. 471, 506 |
| Quem rejeitou | agentes, sob delegação do dono ("ADIAR/REJEITAR no mérito") | mesmo arquivo; `handoff/secoes/05-proximos.md` l. 479 |
| Cardápio automático fica | como "Exemplo calculado pelo app" | DECISIONS, Rodada 4, Decisão 2 |
| Sem revisor profissional nem jurídico | o dono não tem um nem outro | DECISIONS, Decisões 4 e 5 |
| A IA não se apresenta como nutricionista | R4-17 | DECISIONS |

---

## 3. Achados

1. **[Risco legal: MEDIDO no app, HIPÓTESE jurídica]** O personal monta cardápio individual em gramas, define metas de kcal e macros e gera cardápio automático para o aluno. A demonstração faz isso por ele.
   - A Lei 8.234/1991, art. 3º, põe entre as atividades privativas do nutricionista:
     - inciso VII: "assistência e educação nutricional a coletividades ou a indivíduos, sadios ou enfermos";
     - inciso VIII: "assistência dietoterápica… prescrevendo, planejando, analisando, supervisionando e avaliando dietas para enfermos".
     - Texto obtido por busca, porque o planalto.gov.br está fora da rede permitida.
   - O CFN publicou a [Nota Técnica nº 82/2023, "Prescrição dietética como atividade privativa do nutricionista"](https://www.cfn.org.br/wp-content/uploads/2023/11/AMPLIADA_PRESCRI%C3%87%C3%83O-DIET%C3%89TICA-COMO-ATIVIDADE-PRIVATIVA-DO-NUTRICIONISTA.pdf). Ela trata a prescrição dietética como privativa, **inclusive para sadios** (MEDIDO pelo título e pelo resumo de busca; o PDF não foi lido inteiro).
   - O CFN também tem um [Guia para a Fiscalização de clínicas de emagrecimento e aplicativos em nutrição](https://cfn.org.br/guia-para-a-fiscalizacao-clinicas-de-emagrecimento-e-aplicativos-em-nutricao/), que aparece numa notícia de 24/11/2026 (MEDIDO que existe; conteúdo não lido).
   - Não achei posição do CONFEF sobre dieta (MEDIDO: busca sem resultado).
   - Conclusão operacional (HIPÓTESE): metas individuais de kcal e macros com cardápio por refeição, feitas por quem não tem CRN, são o caso mais claro de exercício irregular, e o app hoje as **facilita e ensina**.
2. **[MEDIDO] O texto do app contradiz a ferramenta.**
   - O jeito de trabalhar diz "Dou orientações gerais, sem plano alimentar", mas a aba se chama "Plano alimentar de X".
   - A `DICA_ALIMENTACAO` (`work-style.ts:154`) diz que plano alimentar é do nutricionista só "para quem tem condição de saúde". Isso lê a lei mais estreito que o CFN, que inclui sadios.
   - O aviso de CRN some com um toque e nunca volta.
3. **[MEDIDO] O conferidor compara uma refeição com a meta do dia** e responde com quantidade: "Faltam 115 g de proteína… 18 ovos"; "Calorias 84% abaixo da meta". Erro de produto (o parcial vira julgamento do dia inteiro) e conselho com quantidade (cara de prescrição). Também viola "Cor que Não Julga" no espírito, ainda que sem cor.
4. **[MEDIDO] Não há registro do que se comeu.** O texto é descartado e só a análise aparece. Sem histórico não há repetir, favoritos, recentes, "o que falta registrar" nem uma linha útil no Hoje.
5. **[MEDIDO] O cartão do Hoje é estático**: os mesmos quatro números todo dia, ~150 px.
6. **[MEDIDO] As páginas são longas**: ~2.780 px no aluno e ~3.500 px na aba do personal. O que se usa todo dia ("Conferir") fica no y 2.199.
7. **[MEDIDO] Bugs pequenos com número errado na tela:** ponto decimal no seletor; "marmita…" conta em dobro; escumadeira, copo americano e cheia/rasa sem tratamento.
8. **[MEDIDO] Conflito no sistema visual.** O placar pinta proteína de amarelo, carbo de branco e gordura de cromo. O Código dos Treinos reserva essas cores para C, E e F ("cor de anilha diz qual treino"). O próprio DESIGN.md (l. 508) descreve o placar assim, então é contradição interna do documento.
9. **[MEDIDO] Bases e licenças:**
   - TACO 4ª ed.: "É permitida a reprodução total ou parcial… desde que citada a fonte". Nada específico sobre uso comercial.
   - TBCA: um arquivo complementar da versão 7.0 traz **CC BY-NC-ND 4.0** (não comercial, sem derivadas). Não confirma a licença da base toda, mas é sinal de risco para uso comercial.
   - Open Food Facts: ODbL (atribuição e compartilhamento pela mesma licença) e uso comercial permitido.
   - USDA FDC: CC0/domínio público.
   - Detalhes e fontes na seção 10.

---

## 4. O limite legal, como regra de produto

Não é parecer jurídico; o dono não tem revisor jurídico (Decisão 5). É a linha mais conservadora que ainda deixa a dieta útil (HIPÓTESE jurídica em cada linha). O ponto de partida é a NT 82/2023, segundo a qual a prescrição dietética reúne VET, consistência, macro e micronutrientes e fracionamento (pelo resumo de busca).

| Quem | Pode no app | Não pode no app |
|---|---|---|
| **Personal (CREF)** | registrar o plano que **um nutricionista nomeado** passou (transcrição, com nome e, se quiser, CRN); mandar **orientações gerais** de saúde pública, iguais para qualquer aluno e com fonte (Guia Alimentar do Ministério da Saúde); lembrete prático ligado ao treino ("coma algo leve até 1 h antes"); indicar um nutricionista pelo WhatsApp; ver o que o aluno registrou, **se o aluno quiser enviar** (depois) | montar cardápio com gramas; definir metas de kcal ou macros; usar cardápio automático ou "IA" para o aluno; ver o "gasto diário estimado" do aluno como base de meta |
| **Aluno de personal** | registrar o que comeu; ver o plano do nutricionista e as orientações; registrar ele mesmo o plano do seu nutricionista | (nada bloqueado para o aluno: é registro de si mesmo) |
| **Quem treina sozinho** | registrar o que comeu; usar metas **estimadas pelo app** como calculadora rotulada ("Estimativa do app, não é plano alimentar"); registrar o plano do seu nutricionista | cardápio automático em gramas, pelo menos até revisão jurídica (decisão do dono, ver P1-6) |
| **O app** | somar o que foi registrado; mostrar quanto da meta (vinda de um nutricionista, ou estimada para quem treina sozinho) já foi registrado, sem julgar | dizer o que comer, quanto comer ou o que trocar; comparar uma refeição com a meta do dia; apresentar-se como nutricionista; mostrar "aprovado por nutricionista" ou CRN fictício |

Ressalva (HIPÓTESE): lido ao pé da letra, o inciso VII ("educação nutricional… a indivíduos") alcança até orientação geral. Por isso a orientação do personal deve:
- usar frases de saúde pública com fonte, do Guia Alimentar para a População Brasileira (MS, 2014); cito de memória, então os textos exatos ficam A CONFERIR no próprio Guia;
- ser igual para qualquer aluno, sem individualizar;
- nunca vir do app como conselho calculado.

Campo livre continua existindo (o personal já escreve isso no WhatsApp), mas o app não o preenche por ele.

---

## 5. O que a dieta deve ser AGORA

### 5.1 Escopo mínimo

1. **Registro "Comida de hoje"** (aluno e quem treina sozinho): o que comi hoje, por refeição, com 1 a 3 toques no caso comum.
2. **Plano**, para qualquer perfil:
   - "Plano do nutricionista", registrado com nome; ou
   - para quem treina sozinho, metas estimadas pelo app, com o rótulo de estimativa.
3. **Orientações do personal**: texto geral, sem números.
4. **Uma linha no Hoje.**
5. **Conferidor de texto** ("Escrever"), que vira mais uma forma de registrar, **sem conselhos**.

### 5.2 O que sai agora

- Do personal:
  - "Montar cardápio automático", "Gerar cardápio com IA", "Montar outro automático";
  - "Editar metas" e "Gasto diário estimado de {aluno}";
  - o editor de cardápio em gramas;
  - o nome "Plano alimentar de {aluno}".
  - Arquivos: `diet-view.tsx`, nos blocos `mode="coach"` ao redor de l. 540, 586, 653, 676, 877 e 303/339.
- Da demonstração: os cardápios criados por `demo.ts:216` para alunos de personal. No lugar, um aluno com plano de nutricionista fictício (sem número de CRN) e outro sem plano.
- Os conselhos de `analyzeDiet` (`nutrition.ts:569–615`): todas as frases com quantidade, comparação com meta, "reduza", "troque", "inclua" ou "distribua".
- O X do aviso de CRN (`diet-view.tsx:507`, `CRN_KEY`). O aviso vira uma linha fixa.

O que já foi salvo continua legível. Um cardápio que o personal já salvou aparece só na leitura, com a linha "Montado no app antes de 12/2026. Plano alimentar é do nutricionista." Não apagamos dado do usuário.

### 5.3 Por que o registro entra agora, mesmo com o diário rejeitado

A rejeição de 23/11 tinha um motivo concreto: "sem diário, a 2ª aba ficaria vazia". O motivo era a falta de registro, não um julgamento contra o registro.

Com o editor de cardápio fora do personal, a aba Dieta do aluno de personal fica quase vazia, a não ser que o aluno registre (HIPÓTESE). O PDF do dono (p. 4, item 3) pede "repetir refeição anterior, favoritos e porções… em medidas caseiras". Isso só existe com registro.

Recomendo reabrir com uma entrada no DECISIONS que diga:
- o registro é local (sem conta), entra na cópia de segurança e no "Apagar tudo", e nunca vai para o analytics;
- não há sequência (streak), nota nem cor de "passou";
- a medida de sucesso no piloto é `food_logged` em ≥ 3 dias por semana em parte dos alunos, a combinar no kit do piloto. A meta de uso ainda não existe e precisa de dado.

---

## 6. Desenho a 390 px

Protótipo: `out/dieta-mock/telas.html`, PNGs em `out/dieta-mock/png/`. Tokens do `globals.css`:

| Token | Valor |
|---|---|
| borracha | `#161616` |
| iron | `#12151a` |
| chalk | `#f1f2ee` |
| paper | `#fff` |
| steel | `#535b67` |
| rule | `#d9dcd5` |
| rule-strong | `#b8bcb4` |
| plate-yellow | `#f3b905` |
| danger | `#a8160f` |
| done | iron |

Raios: ficha 6, aba 8, cartão 10. Gutter de 16 px. Fontes: Big Shoulders Display 900 (`.plate-type`) e Archivo.

### 6.1 Tela "Dieta" do aluno: `out/dieta-mock/png/01-dieta-aluno-390.png`

De cima para baixo:

**1. PageHeader "Dieta"**, como hoje, com o botão `⋯` (44×44) à direita. O menu traz:
- "Mostrar sem números";
- "Compartilhar";
- "Plano do nutricionista";
- "Desfazer último registro".

O sub atual sai da tela, que se explica sozinha.

**2. Placar "Hoje"** (`PlacarDaDieta`, ganha a prop `registrado`): fundo borracha de ponta a ponta, padding 14/16/18. Componentes:
- linha 1: "HOJE" (plate, 1,375rem) e o seletor de data `‹ Sex, 11/12 ›`. As setas são de 44×44; "›" fica desabilitado em hoje (opacidade .35, `aria-disabled`);
- numeral (plate 900, 3,4rem, tabular): **"570"** seguido de "de 1.650 kcal" (1,5rem, giz 75%, 9,38:1);
- **régua das refeições**: uma plaquinha por refeição do plano, com 36 px de altura, gap de 6, horário em plate 1,05rem:
  - registrada: cheia de giz, texto iron;
  - a próxima: contorno `--plate-yellow` de 2 px (9,7:1 sobre borracha, ESTIMADO);
  - por vir: contorno giz 35%, texto giz 70%.
  - É `aria-hidden`; a lista abaixo já diz tudo.
  - **Mostra contagem, não calorias, e não usa cor de anilha.** O amarelo aqui é o mesmo de "ação sobre borracha".
- `dl` de 3 colunas com divisória branca 15%: "Proteína **34** de 126 g", "Carboidrato **68** de 172 g", "Gordura **18** de 51 g". Valor em plate 2rem; "de X g" em 1rem, giz 75%.
- **Sem barra colorida.** A barra atual com `COR_MACRO` sai: as cores de anilha são do treino.
- linha de origem (13px, giz 75%), conforme o caso:
  - "Metas da nutricionista Ana Souza (CRN informado), registradas por Camila em 02/12.";
  - "Estimativa do app para quem treina sozinho. Não é plano alimentar.";
  - "Sem metas: o app só soma o que você registra."

**3. "Refeições"** (título de seção, plate 1,6rem) e a lista `ol`. Cada refeição é um cartão (paper, borda rule, raio 10) com cabeçalho de **64 px**:
- selo do horário: borracha, 32 px de altura, plate 1,125rem (o mesmo do cardápio de hoje);
- nome (Archivo 700, 1,0625rem);
- linha de resumo (14px, steel, 6,86:1, uma linha com reticências): "1 pão francês, 1 ovo, café com leite · 400 kcal" ou "Ainda não registrado";
- à direita, ✓ (quadrado iron de 22 px, `--color-done`) quando registrada, e `⋯` ou `›` em 44×44.

**4. A próxima refeição vem aberta.** Regra: a primeira refeição do plano ainda não registrada cujo horário + 30 min é posterior a agora. Se todas já passaram, a última não registrada. É a tolerância de 30 min do DECISIONS. Ela tem borda iron de 1,5 px e o sub "Próxima refeição" em iron 600. O corpo aberto traz:
- "**No plano:** 4 colheres de servir de arroz, 1 concha de feijão, 1 filé de frango, 1 prato de salada · 500 kcal" (14px, steel). Só aparece se há plano;
- **"Comi o do plano"**: botão cheio iron, **56 px**, largura total. Registra em 1 toque os itens do plano daquela refeição;
- "Repetir ontem" e "Favoritas": dois botões de contorno iron 1,5 px, 56 px, lado a lado (gap 8). "Repetir ontem" fica desabilitado, com o texto "Ontem não teve almoço registrado", quando não há o que repetir;
- "+ Alimento" e "Escrever": dois botões de texto sublinhado, 48 px de altura. "Escrever" abre o conferidor atual numa folha.

**5. "+ Outra refeição ou lanche"**: tracejado rule-strong, 56 px.

**6. Abaixo da lista**, cartões recolhidos:
- "Plano da nutricionista" (linha de 56 px com "›", que abre a leitura do plano);
- "Orientações de {personal}" (texto corrido, 15px/1,55).
- "Compartilhar" sai do corpo e vai para o `⋯`. A página fica com ~1.300 px na 390, contra ~2.780 hoje (ESTIMADO pelo protótipo, que tem 1.480 px com a barra de navegação e folga).

Sem plano (quem treina sozinho sem metas, ou aluno sem nutricionista), as refeições vêm de quatro padrões editáveis: Café da manhã 07:00, Almoço 12:30, Lanche 16:00, Jantar 20:00 (HIPÓTESE de padrão). "Comi o do plano" some e "Repetir ontem" vira o botão cheio.

**Toques no caso comum** (ESTIMADO pelo desenho):

| Ação | Toques |
|---|---|
| Comer o do plano | 1 (na Dieta) / 2 (a partir do Hoje) |
| Repetir ontem | 1 |
| Favorita | 2 |
| Alimento recente com a última porção | 3: "+ Alimento" → "+" → "Pronto" |
| Alimento novo | 4 + digitar: "+ Alimento" → digitar → nome → "Adicionar" → "Pronto" |
| Hoje, para pôr 1 item no cardápio | ~7 |

**Desfazer.** Todo registro mostra um toast iron (56 px, `bottom: 76px`, acima da navegação) por **6 s**, com `role="status"`:
- "Almoço registrado: 500 kcal. Hoje: 1.070 de 1.650 kcal."
- O botão "Desfazer" é amarelo sublinhado, com 44 px.
- O toast não some enquanto tem foco ou o ponteiro em cima.
- Depois, o `⋯` da refeição tem "Editar" e "Apagar registro".

### 6.2 Folha "Adicionar ao almoço": `out/dieta-mock/png/02-adicionar-390.png`

- `Dialog` (`src/components/ui.tsx:388`) com uma variante nova `folha`: no celular, presa embaixo, topo a 52 px, raio 12 em cima, alça 36×4. Título "ADICIONAR AO ALMOÇO" (plate 1,375rem) e ✕ em 44×44. O foco inicial vai para a busca.
- Busca: campo de 48 px, borda rule-strong de 1,5, 16px (evita o zoom do iOS), placeholder "Buscar alimento (arroz, ovo, whey…)".
- Sem digitar nada, a folha mostra:
  - "RECENTES NO ALMOÇO": até 8, último uso primeiro, deduplicados por alimento;
  - "FAVORITAS": até 12 no total.
  - Cada linha tem 56 px: nome (600, 15,5px), "da última vez: 4 colheres de servir · 180 g" (13,5px, steel) e um **"+" de 44×44**, que adiciona com a última porção em 1 toque.
- Tocar no nome **abre a porção caseira** na própria linha (fundo chalk):
  - "Quanto?";
  - segmentado de 48 px com as medidas do alimento ("Concha · 86 g", "Escumadeira", "Gramas"). Ver 9.2 sobre `units[]`;
  - **quantidades** em botões de 52 px: ½ 1 1½ 2 3 4. A pré-seleção é a última porção usada ou 1 medida;
  - a conta à vista, com **vírgula**: "**1½ concha ≈ 129 g** · 98 kcal · 6,2 g de proteína". Abaixo, a fonte em 13px: "Feijão carioca cozido: 1 concha = 86 g (Tabela TACO)";
  - "Gramas" troca as quantidades pelo `GramsInput` atual (máx. 2000).
  - Botão cheio de 56 px: "Adicionar 1½ concha".
- Rodapé fixo: "**No almoço:** arroz (4 col. servir) / 1 item · 230 kcal" e o botão "Pronto" (132×56). Cada adição já grava; "Pronto" só fecha.
- Busca sem resultado: "Não achei "{texto}". **Criar alimento**" (o fluxo de `custom_` atual), ou "Escrever do seu jeito", que abre o conferidor.
- **Ordem da busca**: preparos mais comuns primeiro. "ovo" deve trazer "Ovo cozido" antes de "Ovo frito" (HIPÓTESE do que é mais comum; o melhor critério é o uso real, que o registro passa a dar localmente).

### 6.3 Aba Dieta do personal: `out/dieta-mock/png/04-personal-aba-390.png`

- Abaixo das abas, a **regra fixa, sem X** (14px/1,5, iron, filete borracha de 3 px à esquerda): "Plano alimentar e metas de calorias são do nutricionista (Lei 8.234/1991). Aqui você registra o plano que ele passou e manda orientações gerais."
- Cartão **"Plano do nutricionista"**:
  - vazio: "Juliana tem nutricionista? Registre o plano que ele passou: ela vê no app, junto com a ficha, e o link leva os dois.", com o botão cheio de 56 px "Registrar plano do nutricionista" e o link de 48 px "Juliana não tem: mandar indicação no WhatsApp".
  - O registro (Dialog, folha) pede:
    - Nome do nutricionista (obrigatório, 2–80 caracteres);
    - CRN (opcional, texto livre como "CRN-3 12345", **sem** validação nem selo);
    - Data do plano;
    - Metas (opcional, "copie do plano");
    - Refeições (o editor de cardápio atual, reaproveitado, com medidas caseiras);
    - Observações;
    - caixa obrigatória: "Este plano foi passado por um nutricionista. Estou só registrando."
  - Na leitura: "Plano de Ana Souza (CRN informado) · registrado por você em 02/12".
- Cartão **"Orientações gerais"**:
  - "Iguais para qualquer aluno: nada de quantidades, calorias ou cardápio. Vão no link e no texto do WhatsApp.";
  - fichas de 44 px que inserem frases prontas, curtas e de saúde pública ("+ Beber água ao longo do dia", "+ Comida de verdade", "+ Ultraprocessados como exceção", "+ Comer com regularidade"). Textos a conferir no Guia Alimentar;
  - campo livre de até 800 caracteres, com contador.
- Cartão **"Antes do treino"** (opcional): um lembrete que aparece no Hoje do aluno em dia de treino.
- Texto de indicação no WhatsApp (proposta): "Oi, {aluno}! Para montar sua alimentação junto com o treino, o ideal é um nutricionista. Se quiser, te passo um contato. Enquanto isso, registre no app o que você come: ajuda muito na conversa com ele."
- A aba encolhe de ~3.500 px para ~1.200 px (ESTIMADO pelo protótipo).

### 6.4 Estados: `out/dieta-mock/png/05-estados-390.png`

| Estado | O que aparece (texto exato) |
|---|---|
| Carregando | esqueleto: bloco borracha de 150 px (placar) e três linhas de 64 px em chalk-2; sem brilho animado se `prefers-reduced-motion` |
| Vazio, primeiro uso | placar com "Nada registrado" (plate 2,4rem) e "Registre a primeira refeição: são 3 toques. O app soma o dia para você."; botão cheio de 56 px "Registrar café da manhã" (nome da refeição pelo horário) |
| Aluno de personal sem plano de nutricionista | "Sem metas: o app só soma o que você registra. Metas de calorias vêm do seu nutricionista." e "**1.240** kcal registradas hoje" |
| Erro de leitura do armazenamento | "Não consegui ler o que você registrou neste celular. O resto do app continua funcionando. Se tiver uma cópia de segurança, dá para restaurar em Conta." (`Alert tone="error"`, borda `--color-danger`) |
| Sem espaço (`QuotaExceededError`, já tratado em `local.ts:141`) | "O celular está sem espaço para guardar o almoço. Ele ficou só nesta tela. Libere espaço ou apague registros antigos em Conta." com "Tentar de novo" e "Abrir Conta" (56 px) |
| Sem internet | nada muda: registro, busca e medidas caseiras são locais. Só "Escrever", quando a IA estiver ligada, avisa: "Sem conexão: a leitura foi feita pela base do app." |
| Dia anterior | "‹ Qui, 10/12". No topo do placar: "Você está vendo quinta, 10/12. Voltar para hoje". Dá para completar até 7 dias para trás; antes disso, só leitura |
| Mostrar sem números (`⋯`) | o placar mostra só a régua e "3 de 5 refeições registradas"; itens sem kcal; preferência por pessoa (`localStorage`, conveniência) |
| Refeição fora do plano | "+ Outra refeição ou lanche" pede o nome ("Lanche", "Ceia", "Pré-treino") e o horário (opcional) |

Nenhum estado usa vermelho para "passou da meta" nem cor de anilha. `--color-danger` fica só para falha do app.

### 6.5 Movimento

| Elemento | Duração e curva | Com `prefers-reduced-motion` |
|---|---|---|
| Numeral e `dl` do placar ao registrar | conta **do valor anterior** ao novo em 420 ms, `cubic-bezier(0.16,1,0.3,1)` (a curva de `--animate-rise`) | troca instantânea |
| Carga da página | sem animação de número (nunca de zero) | — |
| Plaquinha da régua vira "registrada" | `--animate-stamp` (260 ms, mesma curva) | 1 ms (o globals.css já zera) |
| Abrir e fechar refeição | altura e opacidade, 220 ms, mesma curva | instantâneo |
| Folha de baixo | sobe em 300 ms (translateY 100% → 0); fundo de 0 a 55% em 200 ms | instantâneo |
| Toast | entra em 160 ms (opacidade + 8 px), sai em 120 ms | instantâneo |

Não achei um hook genérico de número que anda no repositório (procurei `requestAnimationFrame` em `src/components`). HIPÓTESE: é preciso criar `useNumeroQueAnda(valor, ms=420)` em `src/lib/numero-anda.ts` (< 50 linhas, sem dependência), com teste de "parte do anterior" e de reduced-motion.

### 6.6 Acessibilidade

- Todo alvo tem ≥ 44 px. As ações de registro têm 56 px, mesmo padrão do treino. Medido no protótipo: nenhum alvo abaixo de 44.
- Contrastes:

  | Texto | Fundo | Contraste |
  |---|---|---|
  | steel | papel | 6,86 |
  | steel | chalk | 6,1 |
  | giz 75% | borracha | 9,38 |
  | iron | amarelo | 10,24 |

  `pencil` (3,39) nunca em texto.
- O seletor de data é um grupo com `aria-label="Dia"`. O numeral tem `aria-live="polite"` só na mudança feita pelo usuário (não na carga).
- A lista de refeições é `ol`, e cada cabeçalho é um `button` com `aria-expanded`.
- O "+" de recentes tem `aria-label` completo: "Adicionar arroz branco cozido, 4 colheres de servir".
- Folha: foco preso, Esc fecha e o foco volta para "+ Alimento" (o `Dialog` atual já devolve o foco).

---

## 7. Como a dieta conversa com o Hoje: uma linha

`out/dieta-mock/png/03-hoje-linha-390.png`

- **Onde**: logo abaixo do campo do treino, substituindo o Panel de `hoje/page.tsx:683–704`. É um componente novo, `LinhaDaComida`, em `src/components/views/diet-hoje.tsx`.
- **Forma**: um `<a>` de **56 px** de altura mínima, papel, borda rule, raio 10, padding 8/4/8/12. Selo do horário (borracha, 32 px), duas linhas de texto e "›" em 44×44. A linha inteira é o alvo.
- **Textos**, por estado:

| Estado | Linha 1 (700, 15,5px) | Linha 2 (13,5px, steel) | Destino |
|---|---|---|---|
| Há refeição a registrar | "Almoço · registrar" | "Hoje: 570 de 1.650 kcal" | `/dieta` com a refeição aberta |
| Nada registrado hoje | "Café da manhã · registrar" | "Nada registrado hoje" | idem |
| Tudo registrado | "✓ Comida de hoje registrada" | "1.610 de 1.650 kcal · 5 refeições" | `/dieta` |
| Sem metas | "Almoço · registrar" | "Hoje: 570 kcal registradas" | idem |
| "Mostrar sem números" ligado | "Almoço · registrar" | "3 de 5 refeições registradas" | idem |
| Antes do registro existir (se o registro atrasar) | "Jantar às 20:00" | "No plano da nutricionista · ver" | `/dieta` |
| Sem plano, sem perfil e sem registro | "Dieta · registrar o que comeu" | "Leva 3 toques" | `/dieta` |

- `aria-label` com a frase inteira: "Dieta: almoço às 12:30, ainda não registrado. Hoje: 570 de 1.650 kcal. Registrar."
- **Não importa `foods.ts`**, para não carregar os 241 alimentos no Hoje: lê só o plano e os registros do dia, já com kcal gravado no item.
- Sem animação de número no Hoje: o valor aparece pronto.
- O aviso `?dieta=1` ("Dieta salva neste celular") continua como está.

---

## 8. O que fica para depois e o que NÃO fazer

### 8.1 Depois (com dado de uso do piloto)

1. **Foto do prato e voz** como atalhos que viram itens editáveis antes de gravar. A IA dá o palpite; a pessoa confirma porção, óleo e molho. O PDF descreve Cal AI e Lifesum assim. A ajuda do Lifesum diz que a porção estimada é ajustada **depois** de registrar ([Lifesum, AI tracking](https://help.lifesum.com/en/article/ai-tracking-explained-15sw7rk/)). Prefiro confirmar antes de gravar.
2. **Código de barras** com Open Food Facts (ODbL): só embalados, consulta por item, cache local, atribuição "© Open Food Facts contributors". O MyFitnessPal pôs o leitor atrás do Premium em 01/10/2022 ([blog MFP](https://blog.myfitnesspal.com/barcode-scan-moving-to-myfitnesspal-premium/)); é um espaço para oferecer de graça.
3. **Enviar o registro** ao personal ou ao nutricionista, com consentimento explícito e por link, no modelo do treino que volta.
4. **Ajuste semanal à moda MacroFactor**, só para quem treina sozinho e rotulado como estimativa. Pela [ajuda do MacroFactor](https://help.macrofactorapp.com/en/articles/247-introduction-to-check-ins-and-coaching-modules), o check-in semanal recomenda ajuste e pode ser recusado. Não confirmei que a tela mostre "meta antiga → nova".
5. Importar plano do Dietbox ou Nutrium, se houver API e o piloto pedir. Não verifiquei se há.
6. Água, micronutrientes, receitas, lista de compras.
7. Foto ou PDF do plano do nutricionista anexado (depende de armazenamento na nuvem, tarefa 18).

### 8.2 NÃO fazer

- personal montando cardápio em gramas ou definindo metas de kcal ou macros;
- cardápio automático ou "IA" para aluno de personal;
- conselho com quantidade ("coma X g", "faltam N ovos") ou comparação de uma refeição com a meta do dia;
- vermelho, verde ou barras de "passou/faltou", e cor de anilha em macro;
- sequência (streak), nota de dieta, medalha por dia "limpo";
- foto do prato, nome de alimento, texto digitado, kcal ou qualquer número de dieta no analytics;
- importar a base inteira do Open Food Facts para dentro do app (peso, qualidade desigual e obrigação de compartilhar a base derivada pela ODbL);
- jejum no centro da tela;
- câmera como entrada principal;
- CRN fictício, selo "aprovado por nutricionista" ou validação de CRN que pareça endosso;
- IA que se apresente como nutricionista (R4-17);
- onças (oz) e unidades dos EUA na interface brasileira.

---

## 9. Medidas caseiras brasileiras

### 9.1 O que o app usa hoje (MEDIDO em `foods.ts` e `nutrition.ts`) e o que propor

| Medida | No app | Referência encontrada | Proposta |
|---|---|---|---|
| Colher de sopa | por alimento (ex.: 23 g de arroz); genérica 15/25 (revisão E6) | varia com alimento e com "cheia/rasa" | aceitar "cheia" e "rasa" como medidas distintas por alimento (A CONFERIR com CRN e IBGE); hoje são ignoradas (l. 136) |
| Colher de servir | arroz 45 g | — | manter |
| Concha | feijão 86 g; genérica 90 | IBGE/Pinheiro (de memória) | manter; aceitar "concha cheia" e "rasa" |
| **Escumadeira** | **não existe**; cai na unidade do alimento | não padronizada; uma fonte não nutricional dá ~45/60/75 g (pequena, média, grande) | adicionar como medida própria de arroz, macarrão, farofa e cuscuz, com valor A CONFERIR na tabela de medidas referidas do IBGE (POF) |
| Unidade | 62 alimentos | — | manter; perguntar tamanho onde varia (banana prata ou nanica, ovo) — depois |
| Fatia | 24 alimentos (pão de forma 25 g) | — | manter |
| **Copo americano** | cai no "copo" genérico de **200 g** | **190 ml** até a borda ([catálogo Nadir](https://nadirfigueiredo.com.br/wp-content/themes/nadir/pdfs/Catalogo_CopoAmericano_bx.pdf); [Wikipedia](https://www.wikipedia.org/wiki/Copo_americano)); tabelas usam ~150 ml servido (de memória, estudo anterior) | medida própria "copo americano" (~150 ml servido, A CONFERIR) separada de "copo (200 ml)" e "copo grande (300 ml)" |
| Pegador (macarrão) | 110 g | — | manter |
| Prato feito / marmita | 500 g | — | corrigir a contagem em dobro (P2-1) |

### 9.2 Mudança de dados

`Food.unit` passa a ser `units: { rotulo: string; g: number; fonte?: "TACO"|"IBGE"|"rotulo"|"estimado" }[]`, com a primeira como padrão:
- `householdMeasure` (`diet-share.ts:21`) e o leitor (`nutrition.ts:205`) passam a escolher a medida certa;
- um teste garante que todo alimento tem ao menos uma medida e que nenhuma medida passa de 1.000 g.

O item registrado guarda `medida: { rotulo, qtd }` além dos gramas. Assim, "1½ concha" volta como "1½ concha" no "Repetir" e no link (é o "Depois" do DECISIONS sobre unidade original, que passa a ser necessário).

A fonte dos valores é a [Tabela de medidas referidas da POF/IBGE](https://www.ibge.gov.br/estatisticas/sociais/saude/24786): 9.980 medidas de 1.970 itens em 2008-09 e 11.050 de 2.534 em 2017-18, segundo [este artigo](https://periodicos.puc-campinas.edu.br/nutricao/article/download/8634/6079/33846). Não abri os valores; cada medida nova fica A CONFERIR com nutricionista (revisão profissional, Parte E).

---

## 10. Bases de alimentos e licenças

| Base | Licença (o que vi) | Bom para | Cuidado | Status |
|---|---|---|---|---|
| **TACO 4ª ed.** (NEPA/UNICAMP, 2011) | "É permitida a reprodução total ou parcial… desde que citada a fonte" (página de créditos, em cópias de terceiros) | base principal de in natura e preparações brasileiras; já é a do app | não fala de uso comercial nem de app; 597 alimentos (de memória); sem atualização desde 2011 | MEDIDO o texto da permissão; uso comercial não confirmado. Contato oficial: NEPA (o estudo anterior registrou taco@unicamp.br, não reconferido) |
| **TBCA** (USP/FoRC, v7.3) | um arquivo complementar da v7.0 traz **CC BY-NC-ND 4.0**; termos da base não achados | ~1.800 alimentos e muitas preparações | se a licença for NC-ND, **não serve para produto comercial** nem para base derivada | MEDIDO o arquivo; licença geral NÃO VERIFICADA. Perguntar ao FoRC antes de usar ([tbca.net.br](https://tbca.net.br/indexen.html)) |
| **Open Food Facts** | base sob ODbL; conteúdo sob DbCL; imagens sob CC BY-SA; uso comercial permitido; atribuição e share-alike na base adaptada ([licença](https://wiki.openfoodfacts.org/ODBL_License), [guia da API](https://openfoodfacts.github.io/openfoodfacts-server/api/tutorials/license-be-on-the-legal-side)) | embalados por código de barras (depois) | qualidade desigual; base adaptada pública precisa ser liberada sob ODbL; não garante precisão | MEDIDO |
| **USDA FoodData Central** | CC0 / domínio público; pede citação ([FDC](https://fdc.nal.usda.gov/), [data.gov](https://catalog.data.gov/dataset/fooddata-central)) | completar o que a TACO não tem (whey, alguns industrializados) | alimentos e preparos dos EUA; nomes em inglês | MEDIDO |

Recomendação: manter TACO como base principal, com citação visível. O rodapé atual "Valores aproximados, principalmente da Tabela TACO." (`nutrition.ts:658`) vira, na tela de leitura do alimento, "Fonte: Tabela TACO (NEPA/UNICAMP, 4ª ed.)" ou "Fonte: USDA FoodData Central".

Não incorporar TBCA até confirmar a licença. Validar uma cesta pequena só do Brasil: ~30 alimentos mais registrados no piloto (ESTIMADO), comparados com TACO e IBGE por um nutricionista. A "cesta dos EUA" do PDF não serve ao público do app.

---

## 11. Referências de mercado

| App | O que vale para o Shape Real | Status da informação |
|---|---|---|
| **MacroFactor** | ajuste semanal recomendado e recusável; registro rápido; "sem julgamento" | check-in recusável: MEDIDO ([ajuda](https://help.macrofactorapp.com/en/articles/247-introduction-to-check-ins-and-coaching-modules)); "meta antiga → nova → por quê" na tela: do PDF, não conferido |
| **Cronometer** | diário simples, detalhe (micros) sob demanda | do PDF e de memória; não conferido |
| **fatsecret / MyFitnessPal** | base enorme feita por usuários (qualidade desigual); no MFP, leitor de código só no Premium desde 01/10/2022 | MFP: MEDIDO ([blog MFP](https://blog.myfitnesspal.com/barcode-scan-moving-to-myfitnesspal-premium/)); fatsecret: de memória |
| **Cal AI / Lifesum** | um "+" que abre foto, voz, texto, busca e código | Lifesum: foto, voz, texto e código MEDIDOS ([ajuda](https://help.lifesum.com/en/article/ai-tracking-explained-15sw7rk/)); porção ajustada depois de registrar, segundo a ajuda; Cal AI: não conferido |
| **Yazio** | visual limpo; jejum como recurso, não como centro | do PDF; não conferido |
| **Dietbox / Nutrium** | modelo certo para o Brasil: o nutricionista faz o plano; o paciente vê o plano, registra e manda foto ou feedback | Dietbox (diário, plano, lista de compras, chat) e Nutrium (app só para pacientes de quem usa o software) por resumo de busca do estudo anterior; não abri os apps |

O que tirar disso: o "Plano do nutricionista" e o registro do Shape Real ficam no lugar do app do paciente do Dietbox ou Nutrium, só que para quem **não** tem esses apps. O personal vira canal de encaminhamento, não autor do plano.

---

## 12. Modelo de dados e onde entra no código

### 12.1 Tipos (`src/lib/domain/types.ts`, perto de `DietPlan`, l. ~352–400)

```ts
type FontePlano =
  | { tipo: "nutricionista"; nome: string; crn?: string; registradoPor: string; em: string; declarou: true }
  | { tipo: "estimativa" }          // quem treina sozinho, metas do app
  | { tipo: "proprio" }             // a pessoa escreveu o próprio
  | { tipo: "legado" };             // cardápio montado no app antes da mudança
interface DietPlan { /* atual */ fonte?: FontePlano; orientacoes?: string; antesDoTreino?: string }

interface MedidaUsada { rotulo: string; qtd: number }            // "concha", 1.5
interface ItemRegistrado extends DietItem { medida?: MedidaUsada } // kcal e macros congelados no registro
interface RegistroRefeicao {
  uid: string; ownerId: string; dia: string /* AAAA-MM-DD local */;
  refeicaoUid?: string; nome: string; hora?: string; itens: ItemRegistrado[];
  origem: "plano" | "repetir" | "favorita" | "recente" | "busca" | "texto";
  registradoEm: string; atualizadoEm: string;
}
interface RefeicaoFavorita { uid: string; ownerId: string; nome: string; itens: ItemRegistrado[]; usadaEm: string }
```

Os nutrientes são **congelados no item** no momento do registro, para que uma correção em `foods.ts` não reescreva o passado.

### 12.2 Armazenamento (`src/lib/data/`)

- Chaves:
  - `sr:v1:comida:{ownerId}:{AAAA-MM}`: lista do mês;
  - `sr:v1:comida-fav:{ownerId}`: até 12 favoritas.
- O prefixo `sr:v1:` faz o registro entrar **sozinho** na cópia de segurança e no "Apagar tudo" (`local.ts:144` e `:553` cobrem `sr:v1:*`; MEDIDO nos comentários).
- Retenção: 4 meses. Os mais antigos são apagados na abertura (~120 dias).
- Tamanho (ESTIMADO): 2–3 KB por dia, ~360 KB em 120 dias. Cabe na cota típica de localStorage (~5 MB, ESTIMADO), mas deve passar pelo medidor de espaço que já existe (`espaco-client.ts`, testes `local.cota.c5`).
- `repository.ts` ganha:
  - `listarComida(ownerId, de, ate)`;
  - `salvarRegistro(r)`;
  - `apagarRegistro(uid)`;
  - `listarFavoritas(ownerId)`;
  - `salvarFavorita(f)`.
- `local.ts` implementa; `demo.ts` cria 3 dias de registro de exemplo para "Rafael"; `supabase.ts` fica com implementação vazia, sinalizada, até a tarefa 18 (contas reais).
- Link do aluno: `buildFichaPacket` (`transfer.ts:329`) leva `fonte`, `orientacoes` e `antesDoTreino`, mas **não** leva registros. O registro é do aluno.

### 12.3 Domínio (`src/lib/domain/comida.ts`, novo, com `comida.test.ts`)

- `totaisDoDia(registros)`;
- `proximaRefeicao(plano, agora, registrosDoDia)`, com tolerância de 30 min;
- `itensDoPlano(meal)` → `ItemRegistrado[]`;
- `repetirOntem(registros, nomeOuUid, hoje)`;
- `recentesDaRefeicao(registros, nome, limite = 8)`, com a última porção por `foodId`;
- `itemDeMedida(food, medida, qtd)`;
- `diaLocal(date)`.

Testes obrigatórios:
- meia-noite e fuso (`dia` local, não UTC);
- tolerância nas bordas (12:59 e 13:01 para um almoço às 12:30);
- plano mudou de horário depois do registro;
- ontem vazio;
- desfazer;
- favorita com alimento próprio apagado;
- vírgula decimal na conta.

### 12.4 Telas

| Arquivo | Mudança |
|---|---|
| `src/app/(painel)/dieta/page.tsx` | troca o sub; renderiza o novo topo (placar com `registrado` e lista de refeições) antes do plano |
| `src/components/views/diet-hoje.tsx` (novo) | `ComidaDeHoje` (placar, régua e refeições) e `LinhaDaComida` (Hoje) |
| `src/components/views/adicionar-alimento.tsx` (novo) | folha "Adicionar ao {refeição}"; carrega `foods.ts` por `import()` sob demanda |
| `src/components/views/diet-read.tsx` | `PlacarDaDieta` ganha `registrado?: MacroTargets` e a régua; tira `COR_MACRO` e a barra |
| `src/components/views/diet-view.tsx` | modo coach sem editor de gramas, metas, automático e IA; aviso fixo; cartões "Plano do nutricionista", "Orientações gerais" e "Antes do treino"; `Analyzer` sem conselhos e com "Registrar no {refeição}"; vírgula decimal em l. 1356, 1377, 1406 |
| `src/components/ui.tsx` | `Dialog` com `variant="folha"`; toast com "Desfazer" (se não houver um) |
| `src/app/(painel)/hoje/page.tsx` | l. 683–704: o Panel vira `<LinhaDaComida/>`, logo abaixo do campo do treino |
| `src/lib/domain/nutrition.ts` | `analyzeDiet` sem conselhos; escumadeira, copo americano e cheia/rasa em `UNIT_PATTERNS`; composto (marmita/PF) cede aos componentes |
| `src/lib/domain/foods.ts` | `unit` → `units[]`; "marmita" deixa de ser alias quando há componentes |
| `src/lib/domain/work-style.ts:154` | nova `DICA_ALIMENTACAO`: "Plano alimentar e metas de calorias são do nutricionista (Lei 8.234/1991), para qualquer aluno. O app ajuda você a registrar o plano dele e a mandar orientações gerais." |
| `src/lib/data/demo.ts:216` | demonstração sem cardápio de personal |
| `app/PRODUCT.md:11` | "…build each student's workout plan (ficha), pass on the nutritionist's plan when there is one…" |
| `src/app/(site)/page.tsx` ~177–188 | "As metas de calorias e proteína também são calculadas pelo app" vira "O app soma e mostra o que conferir. Metas de calorias vêm do seu nutricionista ou de uma estimativa do app, se você treina sozinho." |

### 12.5 Analytics (`src/lib/analytics-props.ts`)

- Evento novo: `food_logged: ["origem", "where"]`, com `origem` em {plano, repetir, favorita, recente, busca, texto} e `where` em {dieta, hoje}.
- Sem kcal, sem nome de alimento, sem contagem de itens.
- `diet_generated` deixa de ser disparado em `mode="coach"`.
- Os testes de allowlist que já existem (`analytics.allowlist.test.ts`) devem cobrir o evento novo.

---

## 13. Recomendações por prioridade

| # | Recomendação | Prioridade | Esforço | Onde |
|---|---|---|---|---|
| 1 | Tirar os conselhos com quantidade e a comparação refeição × meta do conferidor | P0 | P | `nutrition.ts:569–615`; `diet-view.tsx` `Analyzer` |
| 2 | Aba Dieta do personal vira "Plano do nutricionista" + "Orientações gerais"; sai o automático, a IA, as metas e o "gasto estimado" do aluno; aviso fixo sem X; corrigir `DICA_ALIMENTACAO`, `PRODUCT.md`, a demonstração e a página inicial | P0 | M | `diet-view.tsx` (modo coach), `work-style.ts:154`, `demo.ts:216`, `types.ts`, `transfer.ts:329`, `PRODUCT.md:11`, `(site)/page.tsx` |
| 3 | Registro "Comida de hoje" com "Comi o do plano", "Repetir ontem", favoritas, recentes, porção caseira e desfazer | P1 | G | `comida.ts` (novo), `repository.ts`, `local.ts`, `demo.ts`, `diet-hoje.tsx`, `adicionar-alimento.tsx`, `diet-read.tsx`, `ui.tsx` |
| 4 | Linha de 56 px no Hoje no lugar do cartão de metas | P1 | P | `hoje/page.tsx:683–704`; `LinhaDaComida` |
| 5 | Vírgula decimal no seletor de alimento | P1 | P | `diet-view.tsx:1356, 1377, 1406` |
| 6 | Cardápio automático para quem treina sozinho: esconder até revisão jurídica (decisão do dono) | P1 | P | `diet-view.tsx:586, 676, 877`; DECISIONS |
| 7 | Mais de uma medida caseira por alimento (escumadeira, copo americano, cheia/rasa), A CONFERIR com nutricionista | P1 | M | `foods.ts`, `nutrition.ts:131–161`, `diet-share.ts:21` |
| 8 | "Marmita" não conta em dobro | P2 | P | `foods.ts:210`, leitor em `nutrition.ts` |
| 9 | Placar sem cores de anilha (barra fora; `COR_MACRO` sai); corrigir DESIGN.md l. 508 | P2 | P | `diet-read.tsx:81–125`; `DESIGN.md` |
| 10 | "Compartilhar" no `⋯`; página mais curta | P2 | P | `diet-view.tsx` |
| 11 | "Mostrar sem números" | P2 | P | `diet-hoje.tsx` |
| 12 | Alvos de 36 px da edição passam a 44 px | P2 | P | `diet-view.tsx:586, 653` |
| 13 | Busca: preparo comum antes ("Ovo cozido" antes de "Ovo frito") e recentes primeiro | P2 | P | `FoodPicker` em `diet-view.tsx` ~1293–1430 |

Ordem sugerida:
1. 1, 2 e 5 numa rodada (tiram risco e número errado, sem tela nova);
2. depois 3 e 4 juntos (o Hoje só fica útil com registro);
3. 7 a 13 conforme o piloto.

---

## 14. Discordâncias

- **Com o PDF do dono:**
  - "porções em g, **oz** e medidas caseiras": oz não serve ao público brasileiro;
  - "validar cesta pequena **EUA** e Brasil": só Brasil;
  - o PDF não diz **quem** monta o plano. No Brasil é o ponto central, e o PDF trata dieta como se o app ou o personal pudessem prescrever;
  - o modelo MacroFactor (ajuste automático de meta) cabe só para quem treina sozinho, rotulado como estimativa; não para aluno de personal;
  - concordo com "foto e voz depois, como atalhos editáveis" e com "não começar por catálogo enorme nem por câmera";
  - sobre Lifesum, a ajuda oficial diz que a porção estimada se ajusta **depois** de registrar, não antes, como o PDF sugere.
- **Com o DECISIONS (23/11):** o diário foi rejeitado porque "a 2ª aba ficaria vazia". Recomendo reabrir: sem registro não há repetir, favoritos nem linha útil no Hoje, e o PDF pede exatamente isso.
- **Com a Decisão 2 da Rodada 4:** o cardápio automático como "Exemplo calculado pelo app" não deve valer para aluno de personal. Para quem treina sozinho, deve esperar revisão jurídica.
- **Com `DICA_ALIMENTACAO`:** restringe a reserva do nutricionista a "quem tem condição de saúde". O CFN (NT 82/2023) inclui sadios.
- **Com o aviso de CRN que fecha com X:** um aviso legal que some para sempre com um toque não protege ninguém.
- **Com o DESIGN.md (l. 508):** macro colorida com amarelo, branco e cromo contradiz o Código dos Treinos do mesmo documento.
- **Com o `PRODUCT.md:11`:** o personal não "monta a dieta" de cada aluno.
- **Com o estudo anterior (`estudo-visual.md`):** a dieta quase não foi tratada lá e o placar borracha foi mantido. Mantenho o placar borracha, mas sem barra de cor e com a régua das refeições.

---

## 15. O que não deu para ver ou conferir

- Texto integral da Lei 8.234/1991 e de outras páginas: `planalto.gov.br` e `legjur.com` estão fora da lista de hosts (WebFetch deu ENOTFOUND). Usei os resumos de busca.
- O PDF da NT 82/2023 e o Guia de Fiscalização de Aplicativos do CFN: só títulos e resumos; seções não lidas, como a 5.2, "Aplicativos em Nutrição".
- Posição do CONFEF/CREF sobre orientação alimentar pelo personal.
- Licença geral da TBCA; posição da UNICAMP sobre uso comercial da TACO em app.
- Valores da tabela de medidas referidas do IBGE (escumadeira, copo americano, colher cheia ou rasa).
- Telas reais de MacroFactor, Cronometer, Cal AI, Yazio, Dietbox e Nutrium (não instalei apps; algumas afirmações vêm do PDF ou da memória, marcadas assim).
- Uso real: não há dado de quantos alunos abrem a Dieta nem de quantos usam "Conferir o que comi". Dado de saúde não vai para o analytics; o evento `diet_analyzed` existe, mas não consultei o PostHog nesta rodada.
- Desempenho do registro em aparelho fraco (o tamanho e a cota são estimativa).
- O protótipo foi renderizado em Chromium headless a 390 px com as fontes do app. Não foi testado com leitor de tela real.

---

## 16. Riscos

1. **Jurídico (alto, HIPÓTESE):**
   - mesmo com as mudanças, "orientações gerais" e "metas estimadas para quem treina sozinho" podem ser lidas como educação nutricional ou prescrição;
   - um app que gera plano alimentar pode ser enquadrado como pessoa jurídica da área de alimentação (Resolução CFN 702/2021, que exige registro no CRN e responsável técnico nutricionista).
   - Sem revisor jurídico, a linha conservadora é a única defensável.
2. **Retirar o editor do personal pode frustrar quem já usava:** perda de valor percebido (HIPÓTESE). Mitigação: indicação ao nutricionista em 1 toque, orientações prontas, e o registro do aluno (que depois volta para o personal com consentimento).
3. **Registro abandonado:** apps de diário costumam perder usuários depois das primeiras semanas (de memória, sem número conferido). Mitigação: "Comi o do plano" e "Repetir" em 1 toque, nada de culpa, e "Mostrar sem números" para quem não quer contar.
4. **Dado de saúde no aparelho:** o registro alimentar é sensível (LGPD). Fica local, entra no "Apagar tudo", e o link do aluno não o leva. Um vazamento por analytics seria grave; os testes de allowlist precisam cobrir o evento novo.
5. **Nome do nutricionista é dado de terceiro:** só nome e CRN opcional, no aparelho e no link do aluno. Nunca no analytics.
6. **Medidas caseiras erradas viram número errado na tela.** Toda medida nova leva "fonte" e fica A CONFERIR com nutricionista antes de entrar.
7. **Escopo:** o registro é a maior peça (G). Se o tempo apertar, a ordem P0 → linha do Hoje com a "próxima refeição do plano" (sem registro) → registro ainda entrega valor, mas a linha sem registro é bem mais fraca.

---

## 17. Fontes

**Legislação e conselhos:**
- [CFN, Nota Técnica nº 82/2023: Prescrição dietética como atividade privativa do nutricionista](https://www.cfn.org.br/wp-content/uploads/2023/11/AMPLIADA_PRESCRI%C3%87%C3%83O-DIET%C3%89TICA-COMO-ATIVIDADE-PRIVATIVA-DO-NUTRICIONISTA.pdf)
- [CFN, Guia para a Fiscalização: Clínicas de Emagrecimento e Aplicativos em Nutrição](https://cfn.org.br/guia-para-a-fiscalizacao-clinicas-de-emagrecimento-e-aplicativos-em-nutricao/) ([PDF](https://cfn.org.br/wp-content/uploads/2026/11/GUIA-PARA-FISCALIZACAO-Clinicas-de-Emagracimento-e-Aplicativos-de-Nutricao_compressed.pdf))
- [CFN, pareceres](https://cfn.org.br/legislacao/pareceres/)
- Lei 8.234/1991, art. 3º: texto via resultados de busca; o endereço oficial (planalto.gov.br) estava bloqueado nesta rede.

**Bases de alimentos:**
- TACO 4ª ed.: permissão de reprodução vista em [cópia em edisciplinas.usp.br](https://edisciplinas.usp.br/mod/resource/view.php?id=2301180) e [Agência FAPESP](https://agencia.fapesp.br/tabela-de-alimentos-brasileiros/2529)
- [TBCA](https://tbca.net.br/indexen.html) e [arquivo complementar v7.0 com CC BY-NC-ND](https://www.tbca.net.br/arquivosestaticos/Tabelas%20complementares%20_Perfil_Carboidratos_n.pdf)
- [Open Food Facts, ODbL](https://wiki.openfoodfacts.org/ODBL_License) e [guia de licença da API](https://openfoodfacts.github.io/openfoodfacts-server/api/tutorials/license-be-on-the-legal-side)
- [USDA FoodData Central](https://fdc.nal.usda.gov/) e [catálogo data.gov](https://catalog.data.gov/dataset/fooddata-central)

**Medidas caseiras:**
- [IBGE, POF 2017-2018](https://www.ibge.gov.br/estatisticas/sociais/saude/24786)
- [Revista de Nutrição, PUC-Campinas: medidas referidas POF](https://periodicos.puc-campinas.edu.br/nutricao/article/download/8634/6079/33846)
- [Nadir, catálogo do copo americano](https://nadirfigueiredo.com.br/wp-content/themes/nadir/pdfs/Catalogo_CopoAmericano_bx.pdf)
- [Wikipedia, copo americano](https://www.wikipedia.org/wiki/Copo_americano)

**Mercado:**
- [MyFitnessPal, leitor de código no Premium](https://blog.myfitnesspal.com/barcode-scan-moving-to-myfitnesspal-premium/)
- [MacroFactor, check-ins](https://help.macrofactorapp.com/en/articles/247-introduction-to-check-ins-and-coaching-modules)
- [Lifesum, AI tracking](https://help.lifesum.com/en/article/ai-tracking-explained-15sw7rk/)

**Código lido** (todos em `/home/user/shape-real/app`):
- `src/components/views/diet-view.tsx`, `diet-read.tsx`;
- `src/lib/domain/{diet-plan,types,metas-nutricao,nutrition-base,foods,nutrition,diet-share,work-style,next-steps,anamnese-perfil,transfer}.ts`;
- `src/lib/data/{repository,local,demo}.ts`, `src/lib/analytics-props.ts`, `src/components/ui.tsx`, `src/components/aluno/aluno-pagina.tsx`;
- `src/app/(painel)/{dieta,hoje}/page.tsx`, `src/app/(site)/page.tsx`, `src/app/globals.css`;
- `PRODUCT.md`, `DESIGN.md`, `DECISIONS.md`, `docs/revisao/revisao-profissional.md`, `docs/estudo-visual.md`.
