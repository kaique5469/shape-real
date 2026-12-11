# Momentos de pico do Shape Real: o desenho dos seis momentos que ainda não têm desenho

Estudo de 11/12/2026, frente "momentos". É só estudo: nada foi editado em `/home/user/shape-real`. Parte do
`docs/estudo-visual.md` §2.2 (capturas cel-40 a cel-43) e do PDF `estudo-basico.pdf` do dono (p. 1 a 7).

**Legenda.** Toda afirmação que pesa leva uma marca:
- **[MEDIDO]**: vi ou medi agora, no app no ar em modo demonstração, no código ou no render dos protótipos.
- **[ESTIMADO]**: conta ou inferência com a base declarada.
- **[HIPÓTESE]**: aposta que precisa de validação.
- **[memória]**: lembrança minha, não conferida nesta rodada.

Os nomes que aparecem (Camila Duarte, Beatriz Lima) são os da demonstração (`src/lib/data/demo.ts`). O CREF dos
protótipos (012345-G/SP) é inventado.

---

## 0. Resumo

1. O app já tem as peças de uma celebração boa:
   - o carimbo do ✓ (`animate-stamp`, 260 ms)
   - a anilha que entra na barra da semana (`anilha-entra`, 520 ms)
   - o `AnimatedNumber`, que anima do valor anterior
   - a vibração por evento
   - o "Dia de recorde."

   O que falta é o **palco**. O descanso vive numa faixa de 142 px no rodapé. O recorde dura 2,5 s numa linha de 43 px.
   O fim do treino é uma página `iron`, sem a letra nem a cor do treino, e as linhas de recorde ficam a 1,01:1 do fundo.
   Não existe imagem para compartilhar. **[MEDIDO]**
2. A proposta usa **só material de academia**:
   - a anilha deslizando na barra
   - a presilha travando a barra quando a semana fecha
   - o carimbo de borracha "PAGO", que funciona como gíria e como boleto ao mesmo tempo
   - o risco de lápis na marca antiga, como numa ficha de papel
   - a letra moldada na borracha

   Fica de fora tudo o que lembra jogo: confete, XP, chama, mascote e emoji.
3. A intensidade de cada celebração segue a raridade do evento:
   - série: 260 ms
   - recorde: até 1,2 s
   - treino pago: 1,4 s
   - semana fechada: +0,4 s
   - primeira semana fechada: uma folha a mais com uma próxima ação

   Nenhuma celebração bloqueia toque ou pede para ser fechada.
4. **P0:**
   - a **capa do fim do treino** (campo inteiro na cor do treino, carimbo, barra da semana, números do valor anterior)
   - o **descanso em campo inteiro**, recolhível para a barra fixa, com a próxima série editável e o botão grande "Série N feita"
   - o **recorde dentro do descanso**, visível o descanso inteiro e nunca com "Senti dor" marcado. Hoje ele comemora mesmo com dor, se a carga for digitada à mão. **[MEDIDO no código]**

   **P1:**
   - o **cartão de compartilhar** em Canvas 2D, pré-gerado, com Web Share de arquivo e download como alternativa. Medido entre 157 KB e 434 KB, com 5 a 21 ms de desenho e 16 a 88 ms de PNG.
   - a **chegada /abrir** com a ficha "carregada" na barra
   - a **semana fechada** com a presilha

---

## 1. O que fiz e onde conferir

| O quê | Onde | Marca |
|---|---|---|
| Roteiro no app no ar. Demonstração do aluno, 390×844, `reducedMotion`, medição de uso bloqueada (`/ingest/` respondido localmente), `navigator.vibrate` registrado em vez de executado. | `<rascunho>/out/momentos-roteiro.js` | MEDIDO |
| Capturas do app hoje: sessão, recorde ao vivo, descanso, fim do descanso, resumo com recorde e resumo a 360 px | `<rascunho>/out/momentos-shots/m00-sessao.png` … `m05-resumo-360.png` | MEDIDO |
| Protótipo HTML dos seis quadros, com as fontes do próprio app (`big-shoulders-ptbr-v1`, `archivo-ptbr-v1`) | `<rascunho>/out/momentos-mock/telas.html` | — |
| Gerador do cartão em Canvas 2D: `gerar(dados, {formato, fundo})` | `<rascunho>/out/momentos-mock/cartao.html` | — |
| Render dos quadros e dos cartões, com medição de tamanho e tempo, também com CPU 4× mais lenta | `<rascunho>/out/momentos-render.js` | MEDIDO |
| PNGs dos quadros: `01-descanso-campo`, `02-recorde-ao-vivo`, `03-fim-do-descanso`, `04-capa-fim-do-treino`, `05-semana-fechada`, `06-abrir-chegada-360` | `<rascunho>/out/momentos-mock/png/` | — |
| PNGs dos cartões: `cartao-stories-cor`, `cartao-stories-transparente`, `cartao-quadrado-cor`, `cartao-stories-semana-C` | mesma pasta | MEDIDO (tamanhos) |

---

## 2. Diagnóstico: como os seis momentos estão hoje

Tudo nesta seção é **[MEDIDO]**: roteiro ao vivo de 11/12 e leitura do código.

| Momento | Hoje | Medidas | O que falta |
|---|---|---|---|
| (a) Descanso | Faixa no rodapé fixo (`paper/95` com desfoque). Relógio `role=timer` de 2,5rem (40 px) em y=713. −15s/+15s/Pular como botões secundários. O resto da tela continua sendo a lista. | Rodapé: 81 px sem descanso, 142 px com descanso, 145 px no fim, 185 px com recorde e descanso juntos. Fim do descanso: faixa amarela `warn-fill` "Descanso acabou · Série 2 de 3 · Puxada frontal abe…", "+0:01" e OK. Vibração `[180,80,180]` e 2 bipes. | O aluno passa 25 a 35 min do treino em descanso **[ESTIMADO: 4 a 6 exercícios × 3 a 4 séries × 60 a 120 s]** olhando para 142 px. A próxima série (carga e reps) fica escondida na lista. O amarelo de "acabou" colide com o Treino C, que também é amarelo (Cor que Não Julga). |
| (b) Recorde ao vivo | Selo de troféu 20×20 px no ✓. Linha `bg-record` de 43 px no rodapé com o nome cortado ("Puxada frontal aberta (pulley fre…") e a marca "55 kg × 11". Some em 2,5 s (`RECORD_LINE_MS`). | Vibração `[40,60,120]`. Comemora uma vez por exercício na sessão (`celebrated`). `celebrateRecord` (sessao/page.tsx, cerca de 544) **não olha `log.pain`**. | 2,5 s é pouco para quem está com a barra na mão e só vai olhar o celular depois. A marca antiga não aparece, então não se vê o tamanho da conquista. Com dor marcada e carga digitada à mão, o app comemora, contra o espírito da R3-7 e da C1. |
| (c) Fim do treino | `Summary` em `data-surface=dark bg-iron`. "Treino concluído · salvo neste celular", h1 de 2rem "DIA DE RECORDE." / "TREINO NA CONTA." / "PARTE DO TREINO NA CONTA.". Três números. Linhas de recorde `bg-record` com `animate-stamp` e escalonamento de 120 ms. "Desde o último Treino B". "Semana N seguida". | Linha de recorde `#161616` sobre `iron #12151a`: **1,01:1** (calculado). A linha só existe por causa do texto branco. Nenhuma letra, cor ou molde do treino. | O maior momento do app é a tela mais genérica. Não há onde a pessoa "sinta" que pagou o treino, e não há imagem para levar. |
| (d) Compartilhar | Não existe. Só "Enviar para {personal}" (link de treinos, `treinos_link_sent {where:"resumo"}`). | — | A foto pós-treino com "tá pago" acontece em outro app, com arte genérica. |
| (e) Chegada /abrir | Cartão branco sobre `chalk`. "Enviado por {coach}" em 14 px `steel`. h1 de 2rem "{Aluno}, sua ficha chegou.". Lista `ruled` com ícones (ClipboardList, Salad, CalendarCheck), consentimento, botão "Salvar no meu celular", "Sem cadastro…" e o recado depois do botão. | Esqueleto que espelha a estrutura (RM-16, sem CLS). O recado vem depois do botão de propósito: a 360×667 ele empurrava o botão para fora da tela. | Correto e rápido, mas é a primeira impressão do aluno e não tem nada do Código das Anilhas. O personal, que é quem vende, aparece como nota de rodapé. |
| (f) Semana completa | No Hoje: `BarraDaSemana` com a anilha nova (`anilha-nova`), "Meta da semana batida" e "Semanas seguidas" (a partir de 2). No resumo: "Semana N seguida" com `AnimatedNumber` de N−1 para N, só no primeiro treino da semana e com sequência de pelo menos 2. | `weekStreak` conta semanas com pelo menos 1 treino. A semana corrente não quebra a sequência. `weekGoal` devolve `{done, goal, met}`. | Nada marca a semana no momento em que ela **fecha** (o treino que bate a meta). A "Semana N seguida" aparece no primeiro treino da semana, não no que a completa. |

---

## 3. Por que as referências funcionam

O que importa aqui é o mecanismo, não a tela. A coluna "verificação" diz de onde veio cada fato.

| Referência | O que faz | Verificação | Por que funciona | O que levar | O que não levar |
|---|---|---|---|---|---|
| **Strava** | Adesivos transparentes da atividade, salvos no rolo da câmera para colar no Instagram. Só no app (v482+), grátis, e estatística escondida não aparece. | Artigo de suporte, visto em resultado de busca (a página não foi aberta) | A pessoa é a protagonista (a foto é dela) e o app entra como **assinatura de prova** por cima. Respeitar o que está escondido gera confiança para compartilhar. | Versão de fundo transparente. Nunca mostrar o que a pessoa não ligou. | Mapa e rota. Nada de geolocalização. |
| **Hevy** | Vários desenhos de compartilhamento (recordes, volume), opção de fundo transparente, relatório mensal, recordes na tela logo depois de salvar. Estudo de caso da Meta: +42% de compartilhamentos depois do "Share to Stories". | Central de ajuda via busca. O caso da Meta é relato do fornecedor; developers.facebook.com e hevyapp.com foram **recusados pela rede** | O convite aparece **no pico**, logo depois do esforço, com o número que a pessoa quer mostrar. O formato é nativo do Stories. | Convite no fim do treino, nunca depois. 9:16 e transparente. | Carga e volume como padrão. Aqui são opt-in (privacidade, e carga não é o orgulho de todo mundo). |
| **Apple Fitness (anéis)** | Meta diária que "fecha". Dá para pausar o anel num dia de descanso. Prêmio e adesivo animado no dia global de fechar os anéis. Estudo com 140 mil participantes. | Busca. O estudo é da própria Apple e é correlacional | Meta pequena e **fechável**, com uma forma geométrica de completude: o círculo que se fecha é entendido sem texto. | O "fechar" vira **a presilha travando a barra**, um objeto de academia com o mesmo significado. | Anel diário. O nosso ritmo é semanal. |
| **WHOOP** | Avaliação semanal de desempenho toda segunda (precisa de 7 recuperações). O formato pode estar mudando (post da comunidade de 2025). | Busca | É um **ritual de revisão** em dia fixo, separado do dia a dia, com um olhar para a frente. | A semana fechada como momento próprio, com **uma** próxima ação. Casa com o check-in do PDF (p. 4). | Pontuação fisiológica. Não temos e não queremos dado de saúde. |
| **Gentler Streak** | Dia de descanso não quebra a sequência. Dá para marcar doente, lesão ou férias. | Busca (avaliações). O prêmio de design da Apple citado no estudo anterior **não foi conferido** | Uma sequência que perdoa evita o efeito "já quebrei mesmo, tanto faz", que leva ao abandono. | Sequência semanal (já é assim) e uma **pausa** declarada (§10). | Ícones fofos. |
| **Duolingo** | Proteção da sequência ("streak freeze"). O blog oficial relata +3,3% de retenção no D14 ao separar mecânicas. Aversão à perda. | Busca (blog oficial). Contraponto do Mobbin: faltar um dia quase não afeta o hábito | Aversão à perda e compromisso diário funcionam, mas cobram em ansiedade. | Só a proteção. | Sequência diária, chama, lembrete culpado, mascote. |
| **Spotify Wrapped** | Formato Stories desde 2019. Um cartão compartilhável por "história de dados". | Busca (Wikipedia, newsroom) | O dado vira identidade ("isso sou eu"), no **formato nativo** de onde vai ser postado. É raro (uma vez por ano), e raridade dá valor. | 9:16 nativo, um assunto por cartão, raridade (a semana fechada vale mais que o treino). | Gradientes e arte genérica. |
| **Nike Run Club** | Conquistas e marcos. | **Nada encontrado nesta rodada.** O que sei é [memória] | — | Não usado como base. | — |
| **Cultura de academia BR** | "Tá pago!" é a legenda da foto pós-treino ("paguei a dívida com a disciplina"). A ficha é organizada por letra (A/B/C). | sublearn.com via busca, para o sentido da gíria. O uso em campanhas da TotalPass e da Smart Fit vem do estudo anterior (não reconferido). A ficha por letra é prática conhecida e o produto já usa | A linguagem é **da própria pessoa**, não do app. "Pago" transforma o treino em obrigação cumprida, com humor. O carimbo "PAGO" de boleto é um objeto que todo brasileiro reconhece. | O carimbo de borracha com borda dupla, girado. A letra como nome do treino. | Story preto com neon (já recusado, §7 do estudo anterior). |

**Síntese, os seis mecanismos que se repetem:**

1. O pico vem logo depois do esforço.
2. A pessoa é a protagonista e o app é a assinatura.
3. A completude é visível numa forma que fecha.
4. A sequência perdoa.
5. O formato é o nativo do destino.
6. A linguagem é a da tribo.

Os seis momentos abaixo usam esses mecanismos com material de academia.

---

## 4. Academia de verdade, não "app de game"

### 4.1 Inventário de material (o que pode se mexer)

| Objeto real | Movimento | Onde aparece |
|---|---|---|
| Anilha entrando na barra | `translateX(44px → 0)`, 520 ms, assenta sem quicar (já existe: `anilha-entra`) | Barra da semana, recorde de carga, ficha chegando no /abrir |
| Presilha (trava) | Desliza 28 px e trava com um recuo de 2 px | Semana fechada |
| Carimbo de borracha | Desce girado e grande, bate, assenta em −6° | Capa "PAGO", selo "RECORDE" |
| Lápis riscando | Linha de 2 px que se desenha da esquerda para a direita, 180 ms (`.pencil-strike` já existe) | Marca antiga no recorde |
| Letra moldada (molde) | Sobe 24 px com opacidade de 0 a 1, 300 ms | Capa |
| Giz e papel | Nenhum movimento: superfície | Folha da próxima série, folha da semana |

### 4.2 Proibido

Confete, partículas, brilho, XP, nível, ranking, chama ou fogo, mascote, emoji, troféu dourado (já recusado em
DECISIONS), som de moeda ou fanfarra, "Parabéns, campeão!", modal de comemoração com botão de fechar, número contando
a partir do zero.

### 4.3 Intensidade proporcional à raridade

| Evento | Frequência | Celebração | Duração total |
|---|---|---|---|
| Série marcada | dezenas por treino | Carimbo no ✓ (já existe) e vibração de 30 ms | 260 ms |
| Fim do descanso | 10 a 25 por treino | Texto novo, botão cheio, vibração e 2 bipes (já existem) | 260 ms |
| Recorde | 0 a 3 por treino | Faixa de borracha, risco na marca antiga, número | ≤ 1.200 ms |
| Treino pago | 3 a 5 por semana | Capa inteira | ≤ 1.400 ms |
| Semana fechada | 1 por semana | Presilha na capa | +400 ms |
| Primeira semana fechada | 1 na vida | Folha extra com uma próxima ação | sem animação a mais |
| 4, 8 e 12 semanas seguidas | raro | Linha na capa e cartão da semana | sem animação a mais |

### 4.4 Regras que valem para os seis

- **Nunca bloquear a entrada.** Toda animação é de entrada, sobre um conteúdo que já aceita toque, e nenhum toque é engolido. A celebração não pede para ser fechada.
- **Honestidade.**
  - "PAGO" segue a mesma regra de completude do Hoje: `completude().parcial === false`, ou seja, pelo menos 50% das séries planejadas (`LIMIAR_PARCIAL`). Abaixo disso o selo é "REGISTRADO". Treino sem ficha é "TREINO LIVRE". O número de séries ("24 de 25") fica sempre visível logo abaixo.
  - Recorde com dor marcada não é comemorado.
  - Número sem valor anterior não anima.
- **Cor que Não Julga.** A celebração usa a cor do treino como identidade. Nunca verde para "bom". O recorde é sempre borracha com troféu e a palavra.
- **Tinta por Campo.** Branco sobre vermelho, azul e verde. Iron sobre amarelo, branco e cromo.

---

## 5. Vocabulário comum: tokens, movimento, vibração, som e números

### 5.1 Tokens e keyframes novos (em `src/app/globals.css`, junto de `--animate-stamp`)

```css
@theme {
  --ease-assenta: cubic-bezier(0.16, 1, 0.3, 1);   /* a curva que stamp e anilha-entra já usam, agora com nome */
  --ease-trava: cubic-bezier(0.5, 0, 0.75, 0);      /* entra devagar e bate: presilha */
  --animate-carimbo-capa: carimbo-capa 520ms var(--ease-assenta) both;
  --animate-presilha: presilha-trava 360ms var(--ease-trava) both;
  --animate-campo-sobe: campo-sobe 420ms var(--ease-assenta) both;
  --animate-faixa-entra: faixa-entra 360ms var(--ease-assenta) both;
  --animate-risca: risca 180ms ease-out both;
  --animate-molde-sobe: molde-sobe 300ms var(--ease-assenta) both;
}
@keyframes carimbo-capa {
  0%   { transform: rotate(-12deg) scale(1.6); opacity: 0; }
  60%  { transform: rotate(-5deg) scale(0.96); opacity: 1; }
  100% { transform: rotate(-6deg) scale(1); opacity: 1; }
}
@keyframes presilha-trava { 0% { transform: translateX(28px); } 85% { transform: translateX(-2px); } 100% { transform: translateX(0); } }
@keyframes campo-sobe { from { clip-path: inset(0 0 calc(100% - 8px) 0); } to { clip-path: inset(0); } }
@keyframes faixa-entra { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
@keyframes risca { from { transform: scaleX(0); } to { transform: scaleX(1); } }   /* transform-origin: left */
@keyframes molde-sobe { from { transform: translateY(24px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes pulso-fim { 0%, 100% { transform: scale(1); } 40% { transform: scale(1.04); } }
```

Regras:
- **`both` em tudo.** A regra global de movimento reduzido (duração de 1 ms e 1 iteração) faz cada elemento parar no estado final. O estado final também fica no estilo base (por exemplo `rotate(-6deg)` no carimbo), para o caso de a animação nem rodar.
- **Duas durações para números:** `AnimatedNumber` usa 700 ms para os números grandes da capa e 460 ms para a marca do recorde. O componente ganha a prop `ms`.
- **`animation-delay` em linha** dá a sequência de cada momento. Nada de `setTimeout` para coreografia visual, para que a regra global cubra tudo.

### 5.2 Vibração (só Android; o iPhone não vibra na web)

| Evento | Padrão | Situação |
|---|---|---|
| Série marcada | `30` (se não `quiet`) | já existe (`afterDone`) |
| Recorde | `[40,60,120]` | já existe |
| Fim do descanso | `[180,80,180]` e `beep(2)`, só se não estiver atrasado | já existe |
| Fim da isometria | `[120,60,120]` e `beep(3)` | já existe |
| Capa: o carimbo bate | `[120]` em t = +780 ms (impacto do carimbo, §7) | **novo** |
| Presilha trava (semana fechada) | `[15,30,15]` | **novo** |
| /abrir | nenhuma | primeira impressão. Sem toque anterior o Chrome bloqueia de qualquer jeito **[memória]** |
| Cartão gerado ou compartilhado | nenhuma | — |

Regras:
- **Nunca é o único sinal.** Toda vibração tem o par visual e, quando há, o sonoro.
- `navigator.vibrate?.()` sempre com `?.`. No iOS Safari a API não existe **[memória; consistente com o enunciado]**, e o truque de háptico do iOS 18 com `<input switch>` **não** é recomendado (é frágil e depende de detalhe de implementação).
- As vibrações novas respeitam o mesmo `quiet` de quem chamou, para não vibrar duas vezes.

### 5.3 Som

Nenhum som novo. A academia é barulhenta e a pessoa costuma estar com fone ouvindo música: um bipe por cima da música
só se justifica no fim do descanso, que é informação, não festa. **[HIPÓTESE]** O carimbo e a presilha são mudos.

### 5.4 Números: de onde vem o "valor anterior"

| Número | Anima de | Quando não anima |
|---|---|---|
| Volume na capa | volume do último treino da mesma letra (`compareWithLastSameDay`) | primeiro treino daquela letra: aparece pronto |
| "N de M" da semana | N−1 (o valor antes deste treino) | N = 1 |
| Semanas seguidas | sequência−1 (já existe) | sequência < 2 |
| Séries feitas | — | nunca. Não tem anterior com sentido |
| Marca do recorde | marca anterior (por exemplo reps 9 → 11) | primeiro registro do exercício (não é recorde) |
| Relógio do descanso | contagem real (é o tempo) | ±15 s faz uma transição de 200 ms do valor atual para o novo |

O volume anima nos dois sentidos, sem cor e sem seta. O texto "+0,3 t" ou "−0,2 t" diz o sentido. O "Desde o último
Treino B" já mostra queda hoje, então não há mudança de política.

### 5.5 Acessibilidade comum

- **Descanso:**
  - `role=timer` sem anunciar cada segundo (já é assim).
  - No fim, uma região `aria-live="assertive"` com "Descanso acabou. Série 2 de 4, Remada curvada com barra."
  - O foco vai para "Série 2 feita". Hoje ele vai para o OK.
- **Recorde:** `role=status` com "Recorde: Puxada frontal aberta, 55 quilos por 11, mais reps com 55 quilos."
- **Capa:** um h1 de verdade em sr-only com a frase completa ("Treino B pago: 24 de 25 séries, 2 recordes, 3 de 4 treinos na semana"). O carimbo é `aria-hidden`. O foco vai para o h1 (`tabIndex=-1`), não para o botão, para quem usa leitor de tela ouvir o resultado antes das ações.
- **Alvos de toque:** 56 px dentro do treino (descanso e capa), 44 px no mínimo no resto.
- **Contraste** (calculado com a fórmula WCAG):

| Par | Contraste | Uso |
|---|---|---|
| branco / azul | 6,81 | |
| branco / vermelho | 5,20 | |
| branco / verde | 4,77 | |
| iron / amarelo | 10,24 | |
| iron / cromo | 8,27 | |
| amarelo / borracha | 10,13 | |
| `pencil` / borracha | 5,33 | |
| `steel` / papel | 6,86 | |
| branco a 80% / verde | 3,64 | **reprova** em texto pequeno |
| branco a 80% / vermelho | 3,76 | **reprova** em texto pequeno |

  **Regra: nenhum texto com opacidade sobre campo de cor no app.** Use 100% da tinta e diferencie por peso e tamanho. No cartão, texto de 44 px ou mais pode usar 80% (texto grande pede 3:1).

---

## 6. (a) Descanso entre séries em tela cheia

### 6.1 Decisão

Quando o descanso começa, abre o **campo do descanso**: tela inteira abaixo do cabeçalho, na cor do treino. Nele
ficam o relógio grande, o ajuste de tempo e a **próxima série editável**, com o botão grande "Série N feita". "Ver a
ficha" (44 px) recolhe o campo para a barra fixa de hoje, e a escolha fica lembrada em `sr:descanso-campo`
(`"aberto"` por padrão, `"recolhido"`), do mesmo jeito que `SOUND_KEY`.

Assim o "timer fixo" do PDF continua existindo para quem prefere, e quem não mexe ganha o palco. O aluno faz o
exercício inteiro sem rolar a lista: descansa, vê a carga, ajusta, faz a série, toca "Série 2 feita", e o descanso
seguinte já abre com a série 3. É o "Anterior | Meta | Feito na mesma linha" do PDF, num lugar onde cabe.

### 6.2 Layout a 390×844 (protótipo: `png/01-descanso-campo.png`)

```
y=0    ┌──────────────────────────────────────────────┐
       │ ✕  [B] Treino B — Costas, bíceps…    12:41   │ 64  cabeçalho borracha (já existe)
y=64   ├──────────────────────────────────────────────┤ 4   faixa de progresso / cor do treino (já existe)
y=68   │ CAMPO DO DESCANSO   fundo = cor do treino    │     molde "B" 15rem #1a45b8 à direita, top 160
y=80   │ Descanso · Remada curvada c…  [Ver a ficha ▾]│ 44  rótulo 14/20 600 · botão contorno 1,5px
y=132  │ 1:12                                         │ 144 relógio (Big Shoulders 900, 9rem, lh .85)
y=262  │ ██████████████████████████░░░░░░░░  6 px     │     trilho: tinta 30% · preenchimento: tinta 100%
y=284  │ [  −15s  ] [  +15s  ] [  Pular  ]            │ 56  3 colunas, vão 8, contorno 1,5px, raio 8
y=360  │ ┌ folha (papel, raio 12, sombra lift) ─────┐ │
       │ │ PRÓXIMA: SÉRIE 2 DE 4     Última vez 50×6│ │ 22 plate-type · 13 steel
       │ │ CARGA (KG)            REPS               │ │ 12 caixa-alta 600 steel
       │ │ [ −   50   + ]        [ −    6   + ]     │ │ 56 steppers: botões 44×56, valor 22 tabular
       │ │ [barra: anilha amarela · por lado 15]    │ │ 64 BarbellView sobre giz (só exercício com barra)
       │ │ ■ Dica de Camila: tronco a 45°, puxe a…  │ │ 15/22, até 2 linhas
       │ │ [ ✓  Série 2 feita ]                     │ │ 56 contorno iron 1,5px (vira cheio no fim)
y≈696  │ └──────────────────────────────────────────┘ │
       │                                              │     o rodapé "Finalizar treino" fica escondido
y=844  └──────────────────────────────────────────────┘     enquanto o campo está aberto (só pela ficha)
```

**A 360×640:**
- relógio com `font-size: clamp(6rem, 22svh, 9rem)` (cerca de 141 px a 640)
- `@media (max-height: 700px)` esconde a barra e a dica fica em 1 linha
- a folha encosta a 16 px da borda

Medida do protótipo a 390: folha de 362 a 695 px, tudo dentro da primeira tela. **[MEDIDO no protótipo]**

**Por que esconder "Finalizar treino" durante o descanso:** é o botão mais perigoso da sessão e não tem uso no meio
de um descanso. Continua a um toque, via "Ver a ficha".

### 6.3 Tipos

| Elemento | Estilo |
|---|---|
| Rótulo "Descanso · {exercício}" | Archivo 600, 14/20, tinta 100%, 1 linha com reticências |
| Relógio | Big Shoulders Display 900, `clamp(6rem, 22svh, 9rem)`, lh 0.85, `tabular-nums`, tinta |
| −15s / +15s / Pular | Archivo 700, 18/24 |
| "PRÓXIMA: SÉRIE 2 DE 4" | `.plate-type` 22/24 iron |
| "Última vez 50 × 6" | Archivo 500, 13/18 `steel`, `tabular-nums` |
| Rótulos CARGA / REPS | Archivo 600, 12/16, caixa-alta, espaçamento .04em, `steel` |
| Valor do stepper | Archivo 600, 22/28, `tabular-nums`, iron |
| Dica | Archivo 400, 15/22. Prefixo "Dica de Camila:" em 600 |
| "Série 2 feita" | Archivo 700, 18/24 |
| Fim: "BORA: SÉRIE 2." | `.plate-type` 3.5rem (56 px), lh .9, tinta |
| Fim: "+0:04" | Archivo 700, 20/24, `tabular-nums` |

### 6.4 Tokens

| Parte | Token |
|---|---|
| Fundo do campo | `corDaSessao(...).fundo` (A `#d3241c`, B `#1e4fd0`, C `#f3b905`, D `#12843f`, E `#fbfbf9`, F e livre `#a9afb6`) |
| Tinta | `corDaSessao(...).tinta` (branco ou iron, conforme Tinta por Campo) |
| Molde | tom molde da anilha (`#bd1f18`, `#1a45b8`, `#e2ab00`, `#0e7136`, `#ebebe6`, `#9ca2a9`) |
| Botões de tempo | contorno `tinta`, fundo transparente. Pressionado: fundo tinta a 12% |
| Folha | `paper #fff`, `shadow-lift`, raio 12 |
| Stepper | borda `rule-strong #b8bcb4`, raio 8 |
| Botão "Série N feita" no descanso | contorno `iron` 1,5px, texto iron, fundo papel |
| Botão "Série N feita" no fim | **cheio `iron`**, texto `chalk`, altura 64 (a única ação cheia da região) |
| Foco | o `[data-surface]` atual. No campo de cor: anel de 3px na tinta com 2px de folga |

### 6.5 Coreografia

t0 é o toque no ✓ da série 1.

| t (ms) | Elemento | O quê | Duração e curva |
|---|---|---|---|
| 0 | ✓ | `animate-stamp` (já existe), vibração 30 | 260, `--ease-assenta` |
| 250 | Campo | `campo-sobe`, de baixo para cima a partir da área da barra (clip-path `inset(100% 0 0 0)` → `inset(0)`) | 320, `--ease-assenta` |
| 250 | Relógio | aparece já no valor total (por exemplo 1:30), sem contagem de entrada | — |
| 400 | Folha | `rise` (já existe, 420 ms) com 12 px de deslocamento | 420 |
| a cada segundo | Relógio | troca o dígito sem animar (tabular, sem tremer) | — |
| ±15 s | Relógio | transição do valor atual para o novo | 200, ease-out |
| últimos 3 s | Relógio | `pulso-fim` 1 → 1,04 → 1 em cada segundo | 160, ease-out |
| fim | Título | "BORA: SÉRIE 2." com `animate-stamp`. Some o trilho; o relógio vira "+0:00" contando para cima | 260 |
| fim | Botão | "Série 2 feita" passa de contorno para cheio iron, de 56 para 64 de altura | 150, ease-out |
| fim | Vibração e som | `[180,80,180]` e `beep(2)` (já existem) | — |
| toque em "Ver a ficha" | Campo | recolhe para a barra (inverso de `campo-sobe`, 260 ms). A barra atual assume com o mesmo relógio | 260 |

No fim do descanso, **o campo continua na cor do treino**. O amarelo de alerta (`warn-fill`) fica só na barra
recolhida, porque num Treino C ele seria a cor do próprio treino.

### 6.6 Movimento reduzido

- O campo aparece direto, no estado final (1 ms pela regra global).
- Sem pulso nos últimos 3 s.
- O ±15 s troca o número na hora.
- O título do fim aparece sem o carimbo.
- O botão muda de estilo sem transição.
- A informação é idêntica.

### 6.7 Vibração

Fica a de hoje: 30 na série e `[180,80,180]` no fim, só se não estiver atrasado. Nada novo.

### 6.8 Textos (pt-BR, duas variações)

| Lugar | Variação A (padrão) | Variação B |
|---|---|---|
| Rótulo | "Descanso · Remada curvada com barra" | "Respira · Remada curvada com barra" |
| Próxima | "PRÓXIMA: SÉRIE 2 DE 4" | "DEPOIS: SÉRIE 2 DE 4" (o sr-only de hoje já diz "Depois:") |
| Próximo exercício (última série do atual) | "PRÓXIMO: SUPINO RETO · SÉRIE 1 DE 3" | "AGORA VEM: SUPINO RETO" |
| Última vez | "Última vez 50 × 6" | "No último B: 50 × 6" |
| Dica (com personal e `planned.notes`) | "Dica de Camila: tronco a 45°, puxe a barra até o umbigo." | "Camila pediu: tronco a 45°, puxe a barra até o umbigo." |
| Dica (sem nota do personal, com `cue` da biblioteca) | "Dica: {cue}" | "Na execução: {cue}" |
| Fim | "BORA: SÉRIE 2." | "HORA DA SÉRIE 2." (neutra, para personal de público mais formal; ver §8 do estudo anterior) |
| Fim atrasado (voltou depois) | "Descanso acabou há 2 min" (`restEndedAgoText`, já existe) | "Já deu o descanso (há 2 min)" |
| Recolher / abrir | "Ver a ficha" / "Ver descanso" | "Lista" / "Descanso" |
| Botão | "Série 2 feita" | "Fiz a série 2" |

### 6.9 Aluno com personal × quem treina sozinho

| | Com personal | Sozinho |
|---|---|---|
| Linha da dica | "Dica de {primeiro nome}: {planned.notes}", com prioridade sobre o `cue` | `cue` da biblioteca, ou a linha da sugestão de carga que já aparece no cartão do exercício ("Subir para 42,5 kg: você fechou 12 reps em todas as séries.") |
| "Última vez" | igual | igual |
| Com dor marcada | sem sugestão de carga (R3-7 e C1, já existem). A dica vira "Dor marcada: fale com Camila antes de subir carga." | "Dor marcada: sem sugestão de carga hoje." |

### 6.10 Estados

| Estado | Comportamento |
|---|---|
| Última série do exercício | "PRÓXIMO: {exercício} · SÉRIE 1 DE N", com a carga sugerida dele |
| Nenhuma série pendente | `shouldStartRest` já devolve falso: não há descanso nem campo. Vai direto para "Finalizar treino" **[MEDIDO no código]** |
| Bi-set / grupo | `afterDonePlan` não inicia descanso entre membros. O campo só abre no fim do grupo, com "PRÓXIMA: {A1} · SÉRIE 2 DE 3" |
| Exercício por tempo | Steppers trocados por "SEGUNDOS [− 30 +]". O botão principal vira "Começar a contar". O cronômetro de isometria continua o de hoje |
| Assistido | Rótulo "AJUDA (KG)" no lugar de "CARGA (KG)" (`textoTipoRecorde` já fala "menos ajuda") |
| Voltou atrasado do segundo plano | Variante sem vibração (já existe), título "Descanso acabou há 2 min" |
| Offline | Nada muda: tudo é local, e Wake Lock e rascunho já existem |
| Falha ao salvar o rascunho | O aviso que hoje fica no rodapé sobe para o topo do campo (y=68), em faixa `warn-fill` de 44 px. O rodapé está escondido no modo campo |
| Carregando | Não se aplica: o campo nasce de um estado em memória |
| Tela de 360×640 | Relógio pelo `clamp`, barra escondida, dica em 1 linha |

### 6.11 Medição de uso

Valores novos em `SessionFeature` (src/lib/analytics.ts), dentro do `session_feature_used` que já existe:
- `descanso_campo_aberto`
- `descanso_campo_recolhido`
- `serie_marcada_no_campo`

Os `descanso_*` de hoje (atraso, ±15, OK, pular) continuam. Nenhuma carga, rep, nome de exercício ou texto.

### 6.12 Onde no código

- `src/app/(painel)/sessao/campo-do-descanso.tsx` (**novo**): o componente do campo, que recebe `rest`, `next`, `log`, `cor`, `onDone`, `onAdjust` e `onCollapse`. O page.tsx tem 2.192 linhas e não deve crescer.
- `src/app/(painel)/sessao/page.tsx`:
  - o efeito de fim do descanso (cerca de 393 a 414) passa a focar o botão "Série N feita" quando o campo está aberto
  - o rodapé (cerca de 1023 a 1168) fica só para o modo recolhido
  - a chave `sr:descanso-campo` fica ao lado de `SOUND_KEY` (linha 133)
- `src/lib/domain/rest.ts`: `nextSetOf` já dá `{number, of, name}`. Falta uma função pura `proximaDoCampo(exercises, links, mark)` que devolve a série seguinte considerando grupos e troca de exercício (com teste).
- `src/app/globals.css`: `pulso-fim`, `campo-sobe`.
- `src/components/brand.tsx`: `BarbellView` reaproveitado sem mudança.

---

## 7. (b) Recorde ao vivo

### 7.1 Decisão

O recorde aparece **dentro da camada de descanso**, numa faixa de borracha de 96 px no topo do campo. Fica visível
**o descanso inteiro**, e não só 2,5 s, porque é no descanso que a pessoa olha para o celular. Quando o descanso
acaba, a faixa encolhe para uma ficha de 44 px que fica até o exercício trocar.

Em modo recolhido, a linha de 43 px do rodapé fica até o fim do descanso. Sem descanso (último exercício), ela fica
por 8 s. A marca antiga aparece riscada a lápis ao lado da nova: é isso que mostra o tamanho da conquista.

### 7.2 Layout a 390×844 (protótipo: `png/02-recorde-ao-vivo.png`)

```
y=0    ┌──────────────────────────────────────────────┐
       │ cabeçalho 64 + faixa 4                       │
y=68   ├══ FAIXA DO RECORDE · borracha #161616 · 96 ══┤
y=80   │ [troféu RECORDE]                             │ 28  RecordMark (pílula, branco sobre borracha)
y=116  │ Puxada frontal aberta          55 kg × 9 11  │ 20/24 700 · marca 28 Big Shoulders; "9" riscado
y=142  │ mais reps com 55 kg                          │ 14/20 `cromo-claro #d9dde1` (13,25:1)
y=164  ├══════════════════════════════════════════════┤
       │ campo do descanso (cor do treino)            │
y=176  │ Descanso · Puxada frontal…    [Ver a ficha]  │ 44
y=228  │ 1:28                                         │ 120 relógio a 7.5rem (perde 24 px)
y=336  │ ██████████████████░░░░░░                     │
y=356  │ [ −15s ] [ +15s ] [ Pular ]                  │ 56
y=428  │ ┌ folha PRÓXIMA: SÉRIE 2 DE 3 … ───────────┐ │
       │ │ (barra com a anilha nova, se for de carga)│ │
y≈760  │ └───────────────────────────────────────────┘ │
y=844  └──────────────────────────────────────────────┘

Depois do fim do descanso → ficha de 44 px no topo do campo:
       │ [troféu] Recorde · Puxada frontal aberta · 55 × 11 │ 44, borracha, 1 linha com reticências
```

A 360 px, o nome do exercício quebra em até 2 linhas. A faixa cresce para 116 px e o relógio cai para o `clamp`
mínimo.

### 7.3 Tipos e tokens

| Elemento | Estilo | Token |
|---|---|---|
| Faixa | — | `bg-record #161616`, texto `on-record #fff` |
| Pílula "RECORDE" | `RecordMark` atual (troféu e palavra) | já existe |
| Nome do exercício | Archivo 700, 20/24, até 2 linhas | branco (18,10:1) |
| Marca nova | Big Shoulders 900, 28 px, `tabular-nums` | branco |
| Marca antiga | Big Shoulders 700, 22 px, riscada (`.pencil-strike` com `animate-risca`) | `pencil #858c96` (5,33:1) |
| Tipo de recorde | Archivo 500, 14/20 (`textoTipoRecorde`) | `cromo-claro #d9dde1` |
| Anilha nova (recorde de carga) | `BarbellView` com a anilha que faltava entrando | cor da anilha (código das anilhas) |

### 7.4 Coreografia

t0 é o toque no ✓ da série que bateu o recorde.

| t (ms) | Elemento | O quê | Duração e curva |
|---|---|---|---|
| 0 | ✓ e selo de 20 px | `animate-stamp` (já existe), vibração `[40,60,120]` (já existe) | 260 |
| 250 | Campo | `campo-sobe` (se estava fechado) | 320 |
| 400 | Faixa | `faixa-entra`, da esquerda para a direita | 360, `--ease-assenta` |
| 560 | Pílula RECORDE | `animate-stamp` | 260 |
| 760 | Marca antiga | `animate-risca` | 180, ease-out |
| 940 | Marca nova | `AnimatedNumber` do valor anterior para o novo (9 → 11) | 460, `--ease-assenta` |
| 940 | Anilha (só recorde de carga) | `anilha-entra` na barra da folha | 520 |
| ~1.460 | — | fim. Nada mais se mexe | — |
| fim do descanso | Faixa → ficha | altura de 96 para 44 em 260 ms, o texto vira 1 linha | 260 |

**Segundo recorde no mesmo exercício** (a série 3 bate a 2): só a marca da ficha muda, com transição de 460 ms do
valor anterior. Sem faixa, sem vibração (`celebrated` continua valendo).

**Recorde em outro exercício na mesma sessão:** a sequência inteira roda de novo.

### 7.5 Movimento reduzido

A faixa aparece pronta, com a marca antiga já riscada e a nova no valor final. A anilha já está na barra. A vibração
continua (não é movimento visual).

### 7.6 Textos (duas variações)

| Lugar | A | B |
|---|---|---|
| Pílula | "RECORDE" (fixo, `RecordMark`) | — |
| Tipo (já existe em `textoTipoRecorde`) | "mais reps com 55 kg" | "55 kg, 2 reps a mais" |
| Tipo carga | "mais carga" | "carga nova: 52,5 kg" |
| Ficha | "Recorde · Puxada frontal aberta · 55 × 11" | "Recorde na puxada: 55 × 11" |
| sr-only | "Recorde: Puxada frontal aberta, 55 quilos por 11, mais reps com 55 quilos." | — |
| Com personal (linha extra de 14 px na faixa, só no 1º recorde do treino) | "Vai no envio para Camila." | "Camila vai ver no envio." |

### 7.7 Com personal × sozinho

- **Com personal:** a linha "Vai no envio para Camila." conecta o recorde ao envio (o recorde já vai no link de treinos).
- **Sozinho:** sem a linha.
- **Nos dois:** nada de comparação com outras pessoas.

### 7.8 Estados

| Estado | Comportamento |
|---|---|
| **Dor marcada no exercício** (`log.pain === true`) | **Sem comemoração**: sem faixa, sem selo, sem vibração de recorde (só a de 30 ms da série). O recorde fica nos dados, mas a capa não o celebra (§8.8). **Correção: `celebrateRecord` deve começar com `if (log.pain) return false;`** **[MEDIDO: hoje não tem essa guarda]** |
| Primeiro registro do exercício | Não é recorde (já é a regra de `recordFlags`) |
| Isometria (mais tempo) | Marca "45 s ~~40 s~~", tipo "mais tempo" |
| Assistido | "menos ajuda", e a marca mostra a ajuda: "ajuda 20 kg ~~25 kg~~" |
| Offline, carregando, erro | Não se aplicam: o cálculo é local |
| Desfez a série (desmarcou) | A faixa some (260 ms) e `celebrated` libera o exercício (hoje não libera: **[HIPÓTESE, verificar]**) |

### 7.9 Medição de uso

- Ampliar `pr_achieved {count, live}` com `tipo: "forca" | "carga" | "ajuda" | "tempo" | "reps"`: categoria, sem número. Fica em `EVENT_PROPS` e em `ALLOWED_PROPS` (src/lib/analytics-props.ts).
- Nunca o nome do exercício nem a carga.

### 7.10 Onde no código

- `src/app/(painel)/sessao/page.tsx`:
  - `celebrateRecord` (cerca de 544): guarda de dor e marca anterior em `liveRecord`
  - `RECORD_LINE_MS` (linha 135) passa a valer só sem descanso, com 8.000 ms
- `src/lib/domain/progression.ts`: função pura `melhorMarcaAnterior(priorSets, exerciseId, unit)` (com teste), que alimenta a marca riscada.
- `src/app/(painel)/sessao/campo-do-descanso.tsx`: `FaixaDoRecorde`.
- `src/components/record-mark.tsx`: sem mudança.

---

## 8. (c) Fim do treino como capa ("TREINO B · PAGO")

### 8.1 Decisão

O resumo deixa de ser uma página `iron` e vira uma **capa**:
- campo inteiro na cor do treino, com o molde da letra
- o **carimbo** "TREINO B / PAGO", girado −6°, com borda dupla
- a barra da semana sobre um **piso de borracha** (no campo da mesma cor, a anilha do dia sumia: corrigido no protótipo)
- os números animando do valor anterior
- as linhas de recorde em borracha, que agora contrastam com o campo

Abaixo da capa, uma folha de papel com "Como foi?", sentimento, anotação, "Senti dor" e "Corrigir minutos" (tudo o
que já existe, só mudado de lugar). No pé, uma barra fixa de borracha com a ação principal amarela.

O carimbo tem duplo sentido de propósito: "tá pago" da academia e o carimbo "PAGO" do boleto. É objeto, não confete.

### 8.2 Layout a 390×844 (protótipo: `png/04-capa-fim-do-treino.png`)

```
y=0    ┌──────────────────────────────────────────────┐
       │ CAMPO DO TREINO · azul #1e4fd0               │  molde "B" 22rem #1a45b8, right -24, top -12
y=16   │  ╔══════════════════════╗                    │
       │  ║ TREINO B             ║  carimbo −6°       │  "TREINO B" 2.75rem · "PAGO" 7.5rem
       │  ║ PAGO                 ║  borda 4px + 1,5px │  (dupla: 4px por dentro, 1,5px a 6px de folga)
y=180  │  ╚══════════════════════╝                    │
y=200  │ Costas, bíceps e abdômen                     │  16/24 500
y=224  │ Sexta, 11 de dezembro · 52 min ativos        │  16/24 500
y=262  ├══ PISO · borracha #161616 · 136 ════════════┤
y=276  │ SUA SEMANA                          3 de 4   │  plate-type 20 · "3" 28 + "de 4" 16
y=304  │ [A][C][B nova][ ]──────────[presilha]──────  │  BarraDaSemana H=88 (já existe)
y=398  ├══════════════════════════════════════════════┤
y=418  │   24 de 25   │    6,3 t      │      2        │  Big Shoulders 900 2.5rem + 16 · divisória 1px
y=458  │   séries     │ volume · +0,3 t│  recordes    │  13/16 500
y=498  │ ┌ recorde · borracha · 50 ───────────────────┐│
       │ │[troféu] Puxada frontal aberta    55 kg × 11││  16/20 700 · marca 16 700
       │ │                       mais reps com 55 kg  ││  12/16 cromo-claro
       │ └────────────────────────────────────────────┘│
y=556  │ ┌ recorde · Remada curvada com barra  52,5×6 ┐│
       │ └────────────────────────────────────────────┘│
y≈620  │ (rolando: folha de papel "Como foi?" …)       │
y=704  ├══ BARRA FIXA · borracha · 140 ══════════════┤
y=716  │ [ ◯  Enviar para Camila ]                    │  56, amarelo #f3b905, texto iron (10,24:1)
y=784  │ [ ⇪ Compartilhar ]      Concluir sem enviar  │  48 contorno branco 1,5px · link sublinhado 44
y=844  └──────────────────────────────────────────────┘
```

**Rolando para baixo** (abaixo da capa, fundo `chalk`):

```
       ┌ folha (papel) ───────────────────────────────┐
       │ COMO FOI?                                    │  plate-type 22
       │ (Péssimo)(Ruim)(Ok)(Bom)(Ótimo)  radiogroup  │  48 de altura, FEELINGS já existe
       │ Anotação  [textarea]                         │
       │ ▸ Senti dor em algum exercício               │  details (já existe)
       │ Corrigir minutos                             │
       └──────────────────────────────────────────────┘
       Desde o último Treino B: … (linhas de comparação, já existem)
```

**A 360 px:**
- o carimbo escala para 92% (`--carimbo-escala: .92`)
- o molde vai para 18rem
- as três colunas de números ficam (o protótipo coube a 390 com "volume · +0,3 t"; a 360, o rótulo vira só "volume" e o "+0,3 t" desce para uma linha própria de 12 px) **[ESTIMADO]**

### 8.3 Tipos

| Elemento | Estilo |
|---|---|
| Carimbo, linha 1 "TREINO B" | Big Shoulders 900, 2.75rem (44 px), lh .9 |
| Carimbo, linha 2 "PAGO" | Big Shoulders 900, 7.5rem (120 px), lh .82 |
| Nome do dia, data e minutos | Archivo 500, 16/24, tinta 100% |
| "SUA SEMANA" | `.plate-type` 20 |
| "3 de 4" | Big Shoulders 900 28 + Archivo 600 16 |
| Números | Big Shoulders 900, 2.5rem (40 px), `tabular-nums`. Sufixo "de 25" / "t" em Archivo 600 16 |
| Rótulos dos números | Archivo 500, 13/16 |
| Linha de recorde | Archivo 700, 16/20. Marca em 700 16 `tabular-nums`. Tipo em 500 12/16 |
| Botões | Archivo 700, 18/24 (principal), 16/24 (secundário) |

### 8.4 Tokens

| Parte | Token |
|---|---|
| Campo | `corDaSessao(...).fundo`. Livre: cromo `#a9afb6` com tinta iron |
| Molde | tom molde da cor (`#1a45b8` no B: 1,19:1 de propósito, é textura e não informação) |
| Carimbo | `tinta` (branco no B, 6,81:1; iron no C, 10,24:1). Sem fundo próprio |
| Piso da semana | borracha `#161616`. Contra o campo: 2,66 no azul, 3,48 no vermelho, 3,79 no verde. A borda é decorativa e o conteúdo é branco sobre borracha (18,10) |
| Divisórias dos números | tinta a 30% (decorativa) |
| Linha de recorde | `bg-record #161616` com `on-record`. Sobre o campo de cor o contraste de superfície sobe de 1,01 (iron) para 2,66 a 10,13 |
| Barra fixa | borracha `#161616`. Ação principal **amarela** (a regra "amarelo sobre borracha"). Secundária com contorno branco |
| Folha de baixo | `.folha` (papel e `shadow-lift`) sobre `chalk` |

**Com treino C (amarelo):** o botão amarelo na barra de borracha continua certo. O campo amarelo fica acima e a barra
de borracha separa os dois. Conferido em `png/05-semana-fechada.png`, onde a ação é "Concluir" amarelo.

### 8.5 Coreografia

t0 é a confirmação de "Finalizar treino".

| t (ms) | Elemento | O quê | Duração e curva |
|---|---|---|---|
| 0 | Campo | `campo-sobe`: a faixa de 4 px da cor do treino, no cabeçalho da sessão, cresce até virar a capa (continuidade: é "a mesma cor que acompanhou o treino") | 420, `--ease-assenta` |
| 300 | Molde | `molde-sobe` | 300 |
| 260 → 780 | Carimbo | `carimbo-capa` com `animation-delay: 260ms` (desce girado de 1,6× e bate em 60%, por volta de 572 ms) | 520 |
| 780 | Vibração | `[120]`, o impacto sentido do carimbo (Android) | — |
| 780 | Anilha do dia | `anilha-entra` na barra da semana (`novaHoje`, já existe) | 520 |
| 900 | Números | `AnimatedNumber` (700 ms) só onde há valor anterior (§5.4). Séries e recordes aparecem prontos com `rise` | 700 |
| 1.100 | Linhas de recorde | `animate-stamp` com escalonamento de 120 ms (já existe) | 260 cada |
| 1.400 | — | fim. Barra fixa visível desde t=0 (as ações já respondem ao toque durante tudo) | — |
| se a semana fechou | Presilha | `presilha-trava` em t=1.300, vibração `[15,30,15]` em t=1.580 (§11) | 360 |

### 8.6 Movimento reduzido

Capa pronta em 1 ms: carimbo já em −6°, anilha na barra, números no valor final, linhas sem carimbo. A vibração
`[120]` continua.

### 8.7 Textos (duas variações)

| Lugar | A (padrão) | B (neutra, para o §8 do estudo anterior: "PAGO" é gíria demais para um personal caro?) |
|---|---|---|
| Carimbo, treino completo (`!parcial`) | "TREINO B / PAGO" | "TREINO B / NA CONTA" (continua o "Treino na conta." de hoje) |
| Carimbo, parcial | "TREINO B / REGISTRADO" | "PARTE DO B / NA CONTA" |
| Carimbo, treino livre | "TREINO LIVRE / PAGO" | "TREINO LIVRE / NA CONTA" |
| Linha de data | "Sexta, 11 de dezembro · 52 min ativos" | "Sexta, 11/12 · 52 min ativos" |
| Semana | "SUA SEMANA · 3 de 4" | "NA SEMANA · 3 de 4" |
| Recordes = 0 | (a coluna vira "volume" e "séries"; nada de "0 recordes") | — |
| sr-only (h1) | "Treino B pago: 24 de 25 séries, 2 recordes, 3 de 4 treinos na semana." | "Treino B na conta: …" |
| Ação com personal | "Enviar para Camila" | "Mandar para Camila" |
| Secundária com personal | "Concluir sem enviar" (já existe) | "Agora não" |
| Ação sozinho | "Concluir" (já existe) | "Fechar o treino" |
| Compartilhar | "Compartilhar" | "Postar" |

**Recomendação:** o dono escolhe A ou B **por personal**, com uma preferência simples no perfil do coach ("Selo do fim
do treino: PAGO / NA CONTA"). Sem personal, usar A. **[HIPÓTESE: o público de personal premium pode estranhar
"PAGO"]**

### 8.8 Com personal × sozinho

| | Com personal | Sozinho |
|---|---|---|
| Ação principal (amarela) | "Enviar para {primeiro nome}" (`SendToCoach`, já existe) | "Concluir" |
| Secundária | "Compartilhar" e "Concluir sem enviar" | "Compartilhar" |
| Linha extra na capa | — | — (a capa é igual. Quem tem personal ganha a ação, não uma capa diferente) |
| Recorde com dor | Linha "Remada curvada: dor marcada, recorde não comemorado. Camila vai ver." em folha papel, sem troféu | "Remada curvada: dor marcada. Sem comemoração hoje." |

### 8.9 Estados

| Estado | Comportamento |
|---|---|
| Salvando (logo após "Finalizar") | A capa aparece na hora a partir do rascunho em memória. Se a gravação falhar, o alerta que já existe fica no topo da folha e o carimbo não muda: o treino está no rascunho. **[HIPÓTESE: confirmar a ordem gravar → resumo em `finish()`]** |
| Erro ao gravar o sentimento, a nota, os minutos ou a dor | Avisos de `ParteDoResumo` que já existem, dentro da folha |
| Sem ficha (treino livre) | Campo cromo, "TREINO LIVRE". A barra da semana continua |
| Sem meta da semana (`goal` 0 ou sem ficha) | O piso mostra "SUA SEMANA · 3 treinos" sem "de M" e sem espaço vazio |
| Primeiro treino daquela letra | Volume sem animação e sem "+x t". A linha de comparação de hoje ("Primeiro Treino B registrado. Na próxima, a gente compara.") fica na folha |
| Offline | Nada muda (local). "Enviar para Camila" já trata a falta de rede no fluxo de hoje |
| Visualizando como aluno (personal abrindo) | Mesmo desenho, sem vibração (o personal não está no treino). `viewingAsStudent` já existe |
| 360×640 | O carimbo escala, o piso desce para y≈250 e as linhas de recorde rolam |

### 8.10 Medição de uso

- `workout_completed` não muda: `completed_all`, `prs` e `from_program` já descrevem o carimbo.
- `treinos_link_sent {where:"resumo"}` já mede o envio.
- **Novo:** `treino_card_opened {origem:"capa"}` (§9) quando tocar em "Compartilhar".
- Nada de evento de "capa vista": `workout_completed` já marca isso.

### 8.11 Onde no código

- `src/app/(painel)/sessao/capa-do-treino.tsx` (**novo**): capa, carimbo, piso e números. O `Summary` (page.tsx, cerca de 1776 a 2181) vira capa + folha + barra.
- `src/components/treino-visual.tsx`:
  - `Carimbo({letra, palavra, cor})`, componente puro
  - `BarraDaSemana` ganha `fechada` e `travaNova` (§11)
- `src/lib/domain/session-flow.ts`:
  - `seloDoTreino({parcial, livre}) → "PAGO" | "REGISTRADO"`, com teste
  - `summaryTitle` vira o texto sr-only
- `src/app/globals.css`: `carimbo-capa`, `molde-sobe`.

---

## 9. (d) Cartão de compartilhar (Stories 1080×1920 e WhatsApp)

### 9.1 Desenho

Três saídas do mesmo desenho:

| Formato | Tamanho | Para quê |
|---|---|---|
| **Stories, cor** | 1080×1920 | A capa em tela cheia (`png/cartao-stories-cor.png`) |
| **Stories, transparente** | 1080×1920, PNG com alfa | Adesivo para colar na foto do espelho (mecanismo do Strava) (`png/cartao-stories-transparente.png`) |
| **Quadrado** | 1080×1080 | WhatsApp, status e feed (`png/cartao-quadrado-cor.png`) |

Leiaute do Stories, com coordenadas do protótipo:

```
y=0     ┌──────────────────────────────────────┐
        │ (zona de interface do Instagram ≈250) │  [ESTIMADO, memória: evitar texto aqui]
y=300   │ SEXTA · 11 DEZ 2026                  │  Archivo 600 44, tinta 80% (texto grande: ≥3:1)
y=400   │ ╔════════════════════╗               │  carimbo −6°: "TREINO B" 110 · "PAGO" 380
        │ ║ TREINO B / PAGO    ║   molde 1500px│  bordas 14 + 5 px
y≈930   │ ╚════════════════════╝               │
y=1010  │ Costas, bíceps e abdômen             │  Archivo 700 54
y=1060  ├══ PISO borracha 500 (adesivo no transparente, raio 28) ═┤
        │ [A][C][B][ ]──────barra cromada───── │  170 de altura
y=1320  │ 3 DE 4 NA SEMANA                     │  Big Shoulders 64 (ou "SEMANA FECHADA · 3 DE 3")
y=1490  │ 24        2         52               │  Big Shoulders 150
y=1540  │ séries    recordes  min ativos       │  Archivo 600 38
y=1560  ├══════════════════════════════════════┤
y=1640  │ Ficha de Camila Duarte · CREF …      │  Archivo 600 36 (desligável; padrão ligado)
y=1730  │ SHAPE·REAL                           │  Big Shoulders 60, ponto vermelho (branco no A)
        │ (zona inferior do Instagram ≈340)     │  [ESTIMADO, memória]
y=1920  └──────────────────────────────────────┘
```

**Achado do render: a anilha do dia sumia no campo da mesma cor** (anilha azul no B azul, amarela no C amarelo). Daí
o **piso de borracha** sob a barra, no cartão e na capa. No transparente, o piso vira o adesivo (borracha a 88%,
raio 28). **[MEDIDO no render]**

**Achado do render: no transparente, as linhas do personal e da marca saem sem sombra.** O protótipo desliga a sombra
antes do piso e não religa. Sobre foto clara elas sumiriam. Na implementação, **essas duas linhas entram no adesivo**
(abaixo dos números, dentro do piso), e o carimbo ganha contorno escuro de 3 px além da sombra. Assim o adesivo é
legível sobre qualquer foto. **[MEDIDO: as linhas não aparecem sobre fundo branco no PNG]**

### 9.2 Conteúdo e privacidade

| Item | Padrão | Observação |
|---|---|---|
| Letra, nome do dia, data | sempre | — |
| Carimbo PAGO / REGISTRADO / TREINO LIVRE | sempre | mesma regra da capa |
| Séries, minutos ativos, nº de recordes | sempre | números de atividade, não de corpo |
| Barra da semana e "N de M" | sempre | — |
| Linha do personal ("Ficha de Camila Duarte · CREF") | **ligado** | desligável no preview. **[HIPÓTESE: o personal quer aparecer (é marketing dele) e o aluno aceita. Decisão do dono]** |
| Cargas, volume, marcas dos recordes | **desligado** | interruptor "Mostrar cargas". A escolha fica lembrada no aparelho (`sr:cartao-cargas`) |
| Peso corporal, medidas, fotos, dieta, dor, anotação, sentimento | **nunca** | não existe interruptor. Só entra se, no futuro, a pessoa ligar explicitamente uma opção própria (o enunciado permite, mas eu não recomendo para o beta) |
| Nome do aluno | **nunca** | quem posta já é a pessoa |
| URL com `#d=`, QR, id | **nunca** | o hash carrega dados do aluno |
| Marca SHAPE·REAL | sempre | sem link. Um domínio em texto puro é decisão do dono |

A regra fica numa função pura testada: `conteudoDoCartao(sessao, opcoes) → DadosDoCartao`. O teste afirma que, com
qualquer `opcoes`, o resultado nunca tem campo de peso, medida, foto, dieta, dor, nota ou nome do aluno. Com
`cargas: false`, nenhuma string do resultado tem "kg" nem "t".

### 9.3 Técnica no navegador

**1. Canvas 2D, não SVG → PNG.** Desenhar SVG num canvas com fonte própria exige embutir a fonte em base64 no SVG. Há
casos de canvas "contaminado" e de fontes ignoradas no Safari. **[memória: não reconferido]** O canvas 2D usa direto
as fontes que a página já carregou (`"Big Shoulders Display"` e `"Archivo Variable"`, nomes fixos em `globals.css`,
com o subconjunto pt-BR cobrindo `×`, `·`, `−`, acentos). **[MEDIDO no CSS]**

**2. Pré-gerar.** `navigator.share()` exige ativação recente do usuário. Se o PNG for gerado depois do toque, o toque
pode "expirar" (o comentário em `deliverBackup` já registra isso). Então:

```ts
// ao abrir a capa, em requestIdleCallback (ou setTimeout 600 ms como reserva):
const dados = conteudoDoCartao(sessao, opcoes);
await document.fonts.load('900 380px "Big Shoulders Display"');
await document.fonts.load('600 44px "Archivo Variable"');
const blob = await desenharCartao(dados, { formato: "stories", fundo: "cor" }); // canvas.toBlob('image/png')
// guardado em ref; regerado só quando o usuário muda uma opção no preview
```

**3. Compartilhar.** O desenho do preview é uma tela inteira sobre a capa, não uma página nova:
- Botões no preview: "Compartilhar" (principal), formato (Stories / Quadrado / Adesivo), "Mostrar cargas", "Mostrar personal".
- `const file = new File([blob], "shape-real-treino-b.png", { type: "image/png" })`
- `if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file] })`, só com arquivo, sem `text` (alguns destinos descartam um dos dois **[memória]**)
- `AbortError` → a pessoa desistiu: nada acontece, e o evento registra `resultado:"cancelado"`
- sem suporte → download por `<a download>` com `URL.createObjectURL`
- no desktop, também "Copiar imagem" (`navigator.clipboard.write([new ClipboardItem({"image/png": blob})])`)
- se o download for bloqueado → abre a imagem numa aba nova com a instrução "Toque e segure para salvar"

**4. Generalizar `deliverBackup`.** O caminho share → download de `src/lib/transfer-client.ts` (cerca de 127 a 150)
vira `src/lib/share-file.ts`, `compartilharArquivo(file, {fallback})`, usado pelo backup e pelo cartão (com teste da
ordem das tentativas).

**5. Carregamento.** `src/lib/cartao-treino.ts` e o desenho entram por `import()` dinâmico ao abrir a capa. Nada no
bundle inicial da sessão, então o teto de +10% de LCP do PRODUCT.md não é tocado. Sem dependência nova
(`html2canvas` e similares estão fora).

**6. Offline.** Funciona: o service worker já guarda os `.woff2` citados no CSS (`fontesDoCss` em `sr-assets`). Se a
fonte não carregar, `document.fonts.load` resolve sem a fonte e o canvas cai na Archivo. Testar `document.fonts.check`
antes e, se falhar, desenhar mesmo assim (melhor um cartão com a fonte reserva do que nenhum).

**7. Medições do protótipo.** Chromium sem janela, no desktop, depois da correção do piso. **[MEDIDO]**

| Cartão | PNG | Desenho | `toBlob` |
|---|---|---|---|
| Stories, cor | 237,6 KiB | 5–6 ms | 16–27 ms |
| Stories, transparente | 434,5 KiB | — | 32–40 ms |
| Quadrado | 157,3 KiB | — | 12–15 ms |
| Stories, semana C fechada | 222,8 KiB | — | — |
| Stories, cor, CPU 4× mais lenta | — | ~21 ms | 84–88 ms |

- Primeira carga de fonte: 13 a 18 ms (fontes já em cache local).
- Num Android de entrada, com fator maior que 4×, o PNG pode passar de 150 ms **[ESTIMADO]**. Por isso a pré-geração ociosa.

**Tamanho:** o estudo anterior cita ~600 KB como limite e falhas acima de ~300 KB para a **imagem de prévia de link
(OG)** do WhatsApp. Isso não vale para imagem enviada como arquivo, mas o transparente passa de 300 KB. Como o
transparente vai para o Instagram, e não para prévia de link, não é bloqueio. Se for preciso, dá para reduzir a
paleta, porque o desenho é chapado. **[ESTIMADO]**

### 9.4 Coreografia do preview

- **Abrir:** a folha do preview sobe com `rise` (420 ms) e a imagem já está pronta (pré-gerada), sem esqueleto.
- **Trocar uma opção:** a imagem antiga fica com 60% de opacidade e a nova entra em 150 ms (regerar leva menos de 100 ms).
- **Movimento reduzido:** troca direta.
- **Vibração:** nenhuma.

### 9.5 Textos (duas variações)

| Lugar | A | B |
|---|---|---|
| Título do preview | "Compartilhar o treino" | "Levar pro story" |
| Formatos | "Stories" · "Quadrado" · "Adesivo" | "Tela cheia" · "Quadrado" · "Sem fundo" |
| Interruptor de cargas | "Mostrar cargas" (descrição: "Carga e volume aparecem na imagem.") | "Incluir cargas e volume" |
| Interruptor do personal | "Mostrar Camila" (descrição: "Nome e CREF de quem montou a ficha.") | "Assinar com Camila" |
| Nota fixa de privacidade | "Peso, medidas, fotos e dieta nunca entram na imagem." | "A imagem não leva peso, medidas, fotos nem dieta." |
| Botão | "Compartilhar" | "Postar" |
| Sem Web Share | "Baixar imagem" | "Salvar imagem" |
| Desktop | "Copiar imagem" | "Copiar" |
| Copiada | "Imagem copiada." | "Pronto, é só colar." |
| Erro ao gerar | "Não deu para montar a imagem. Tente de novo." + "Tentar de novo" | "A imagem não saiu. Tentar de novo?" |
| Download bloqueado | "Abrimos a imagem numa aba nova. Toque e segure para salvar." | — |

### 9.6 Com personal × sozinho

| | Com personal | Sozinho |
|---|---|---|
| Linha do personal | presente, ligada | ausente (o interruptor nem aparece) |
| Onde fica "Compartilhar" | secundário, porque o envio ao personal é o principal | secundário, ao lado de "Concluir" |
| Cartão da semana (§11) | "Ficha de Camila Duarte" no rodapé | só a marca |

### 9.7 Estados

| Estado | Comportamento |
|---|---|
| Carregando (pré-geração não terminou) | O botão "Compartilhar" do preview fica **habilitado**. Se a imagem não estiver pronta, mostra "Montando a imagem…" por até 400 ms e só então chama `share`, o que arrisca a ativação. Se o tempo passar de 1 s, troca o botão por "Compartilhar agora" (novo toque, nova ativação) |
| Erro | Texto de §9.5 e "Tentar de novo" |
| Offline | Funciona (§9.3.6) |
| Sem suporte a arquivo | Download, depois aba nova |

### 9.8 Medição de uso (sem dado de saúde)

```ts
treino_card_opened: { origem: "capa" | "semana" | "historico" };
treino_card_shared: {
  formato: "stories" | "quadrado" | "adesivo";
  cargas: boolean;
  personal: boolean;
  resultado: "compartilhado" | "baixado" | "copiado" | "aba" | "cancelado" | "falhou";
};
```

- `share()` resolvido quer dizer que a pessoa escolheu um destino, não que postou. O painel deve chamar de "enviou para outro app".
- Ambos ficam em `EventName`, `EVENT_PROPS` e `ALLOWED_PROPS`, com teste de lista permitida (o padrão de `analytics.allowlist.test.ts`).

### 9.9 Onde no código

- `src/lib/cartao-treino.ts` (**novo**): `conteudoDoCartao` (puro, com teste de privacidade) e `desenharCartao` (canvas).
- `src/lib/share-file.ts` (**novo**): extraído de `transfer-client.ts`.
- `src/app/(painel)/sessao/compartilhar-treino.tsx` (**novo**): preview e opções.
- `src/lib/analytics.ts` e `src/lib/analytics-props.ts`: os dois eventos.

---

## 10. (e) Chegada da ficha em /abrir

### 10.1 Decisão

O topo da página vira **borracha**, com:
- a marca
- **o personal como autor**: "Ficha de Camila Duarte · CREF …"
- o h1 com a última linha em amarelo
- a **barra "carregada"**: uma anilha por treino da ficha, com a letra moldada, entrando na barra

Abaixo, em papel: consentimento, botão iron "Salvar no meu celular", "Sem cadastro…" e o recado (depois do botão,
mantendo a decisão da M-B).

A barra carregada é a primeira vez que o aluno vê o Código das Anilhas. Ela ensina, sem texto, que "A é vermelho, B é
azul, C é amarelo", e é a mesma cor que ele vai ver no Hoje e na sessão.

### 10.2 Layout a 360×667 (o pior caso que a M-B mediu; protótipo `png/06-abrir-chegada-360.png`)

```
y=0    ┌────────────────────────────────────┐
       │ TOPO · borracha #161616            │
y=24   │ [logo] SHAPE REAL                  │  24
y=68   │ Ficha de Camila Duarte · CREF 0…   │  14/20: nome 700 branco · CREF 500 pencil (5,33)
y=92   │ BEATRIZ,                           │  plate-type 2.25rem (36), lh .95, branco
y=126  │ SUA FICHA CHEGOU.                  │  idem, amarelo #f3b905 (10,13:1)
y=176  │ ──[A][B][C]══════════════════      │  barra 96 de altura; anilhas 40×96, letra 28 molde
y=280  │ Full Body · Hipertrofia · 3 treinos: A, B e C │ 14/20 cromo-claro; "3 treinos…" 700 branco
y=310  ├════════════════════════════════════┤
       │ PAPEL #fff                          │
y=328  │ Ao salvar, você autoriza guardar …  │  14/20 iron (consentimento, já existe)
y=379  │ [   Salvar no meu celular   ]       │  56, iron cheio, texto chalk
y=435  │                                     │  ← borda inferior do botão: 435 px [MEDIDO no protótipo]
y=447  │ Sem cadastro. Fica tudo neste …     │  14/20 steel
y=495  │ ┌ Recado de Camila (10/12): começa ┐│  folha, 16/24
       │ │ segunda pelo A. Qualquer dor, me…││
y≈562  │ └──────────────────────────────────┘│
y=667  └────────────────────────────────────┘
```

O botão fica inteiro na primeira tela a 360×667, a 232 px da borda. Isso preserva o motivo da decisão da M-B (o
recado vem depois). **[MEDIDO no protótipo]**

Com ficha de 6 treinos (A a F), as anilhas ficam com 34 px e cabem até 7 a 360. Com 1 treino, uma anilha só e a barra
mais curta.

### 10.3 Tipos e tokens

| Elemento | Estilo | Token |
|---|---|---|
| Topo | — | borracha `#161616`, `data-surface="dark"` (o foco já segue isso) |
| "Ficha de {coach}" | Archivo 700 14/20 | branco |
| CREF | Archivo 500 14/20 | `pencil #858c96` (5,33) |
| h1 linha 1 | `.plate-type` 2.25rem | branco |
| h1 linha 2 | `.plate-type` 2.25rem | **amarelo `#f3b905`** (o único amarelo da página, e não é botão) |
| Anilhas | `fichaCarregada`: largura 40 (34 com 6 ou mais), altura 96, raio 6, letra Big Shoulders 900 28 em tom molde | cores do código |
| Linha do programa | Archivo 500 14/20, final em 700 | `cromo-claro #d9dde1` / branco |
| Corpo | — | papel `#fff`, botão `iron` cheio (a regra "iron sobre claro") |
| Recado | `.folha` 16/24, "Recado de Camila (10/12):" em 700 | iron sobre papel |

Sobre o amarelo no h1: "uma ação cheia por região" fala de botões. Aqui o amarelo é tinta de título sobre borracha,
a mesma combinação da landing. **[HIPÓTESE: o dono pode preferir branco; a regra "Campo Inteiro" não proíbe]**

### 10.4 Coreografia

| t (ms) | Elemento | O quê | Duração e curva |
|---|---|---|---|
| 0 | Tudo | Esqueleto → conteúdo, sem movimento (o esqueleto já reserva a altura; **ele precisa reservar os 96 px da barra**, senão há CLS) | — |
| 120 | Anilha A | `anilha-entra` (44 px → 0) | 520, `--ease-assenta` |
| 210 | Anilha B | idem (escalonamento de 90 ms) | 520 |
| 300 | Anilha C | idem | 520 |
| 820 | — | fim | — |

**Não animar o h1:** é o LCP provável da rota, e animar opacidade atrasaria a métrica **[ESTIMADO]**.

**Movimento reduzido:** anilhas já na barra.

**Vibração:** nenhuma. É a primeira impressão, ainda não houve toque, e o Chrome bloquearia de qualquer jeito
**[memória]**.

### 10.5 Textos (duas variações)

| Lugar | A | B |
|---|---|---|
| Autor | "Ficha de Camila Duarte · CREF 012345-G/SP" | "Montada por Camila Duarte · CREF …" |
| h1 só ficha | "BEATRIZ, / SUA FICHA CHEGOU." | "BEATRIZ, / SEU TREINO ESTÁ AQUI." |
| h1 ficha e dieta | "BEATRIZ, / SUA FICHA E SUA DIETA CHEGARAM." (quebra em 3 linhas a 360) | "BEATRIZ, / FICHA E DIETA NA MÃO." |
| h1 atualização | "BEATRIZ, / SUA FICHA NOVA CHEGOU." | "BEATRIZ, / FICHA ATUALIZADA." |
| Linha do programa | "Full Body · Hipertrofia · 3 treinos: A, B e C" | "3 treinos (A, B e C) · Full Body" |
| Botão | "Salvar no meu celular" (já existe) | "Guardar no celular" |
| Atualizar | "Atualizar minha ficha" (já existe) | "Trocar pela nova" |
| Sem cadastro | "Sem cadastro. Fica tudo neste celular; na próxima vez, é só abrir o app." | "Nada de conta nem senha. Fica neste celular." |
| Recado | "Recado de Camila (10/12): …" (`textoDoRecado`, já existe) | — |

Sem nome do aluno no link (caso possível): "SUA FICHA / CHEGOU." em duas linhas, com a segunda em amarelo.

### 10.6 Com personal × sozinho

/abrir é, por definição, do aluno com personal. Para quem treina sozinho, o **mesmo componente** (`FichaCarregada`)
aparece uma vez depois de gerar a própria ficha em /inicio: "SUA FICHA / ESTÁ PRONTA." com a barra carregada e o
botão "Começar pelo Treino A". Sem autor e sem CREF.

### 10.7 Estados (todos já existem; mudam só de pele)

| Estado | Comportamento |
|---|---|
| `lendo` | Esqueleto com o topo de borracha da mesma altura (310 px a 360) e o bloco do botão |
| `pronto` | O desenho acima |
| `invalido` | Topo de borracha **sem barra**, h1 "ESSE LINK NÃO ABRIU." e o texto e as ações que já existem (`link_dead_end_shown`) |
| `atualize` | Topo igual, h1 "ATUALIZE O APP PARA ABRIR." |
| Offline | O link é local (hash). Abre igual |
| Navegador interno do Instagram ou WhatsApp no iOS (`ios_browser`) | O aviso que já existe vai na folha, acima do botão |

### 10.8 Medição de uso

- **Novo:** `ficha_link_shown {treinos_n: 1..7, tem_recado: boolean, tem_dieta: boolean, ios_browser: boolean}` no estado `pronto`.
- Hoje só `ficha_link_opened` existe, e ele dispara **ao salvar**, então não há como medir exibição → salvar. **[MEDIDO no código]**
- Sem nome, sem CREF, sem id do personal.

### 10.9 Onde no código

- `src/app/abrir/page.tsx`: estrutura de topo e corpo, esqueleto com a altura da barra.
- `src/components/treino-visual.tsx`: `FichaCarregada({letras, cores})`, um SVG ou divs com `anilha-entra` e `animation-delay`.
- `src/lib/analytics.ts`: `ficha_link_shown`.
- A imagem OG por rota é de outra frente: não misturar.

---

## 11. (f) Primeira semana completa e sequência

### 11.1 Decisão

1. **A semana é a unidade.** Fica a semântica de `weekStreak` (semanas com treino, sem sequência diária). É o mecanismo do Gentler, e não o do Duolingo.
2. **A semana fecha no treino que bate a meta** (`weekGoal().met` passa de falso para verdadeiro neste treino). Na capa, depois da anilha do dia, **a presilha trava a barra** e "SUA SEMANA · 3 de 4" vira "SEMANA FECHADA · 3 de 3". É o "fechar o anel", com objeto de academia.
3. **A primeira semana fechada da vida** ganha uma folha a mais na capa, com **uma** próxima ação (a ideia do check-in do PDF).
4. **Marcos de 4, 8 e 12 semanas seguidas:** uma linha na capa e o cartão da semana. Sem medalhas.
5. **Pausa** (P2, decisão do dono): "Vou ficar fora (férias, doença)". Até 2 semanas que não quebram a sequência, marcadas com uma presilha aberta cinza na história. **[HIPÓTESE: hoje férias zeram a sequência e quem volta encontra "1 semana"]**

### 11.2 Layout da capa com a semana fechada (protótipo `png/05-semana-fechada.png`, Treino C)

```
y=0    ┌──────────────────────────────────────────────┐
       │ CAMPO amarelo #f3b905 · tinta iron            │
       │  ╔ TREINO C / PAGO ╗  (iron, 10,24:1)         │
       │ Pernas e glúteos · Domingo, 13 de dezembro …  │
y=262  ├══ PISO borracha ══════════════════════════════┤
       │ SEMANA FECHADA                       3 de 3   │  "SEMANA FECHADA" plate-type 20 branco
       │ [A][B][C nova]║presilha travada║──────────   │  presilha encostada na última anilha
y=398  ├───────────────────────────────────────────────┤
       │ ┌ folha (papel) · só na 1ª vez ─────────────┐ │
       │ │ PRIMEIRA SEMANA FECHADA                   │ │  plate-type 22
       │ │ Os três treinos da ficha, de segunda a    │ │  16/24
       │ │ domingo. Segunda tem Treino A, com as     │ │
       │ │ cargas que você fez hoje.                 │ │
       │ └───────────────────────────────────────────┘ │
       │  18 de 18 séries │ 1 recorde                  │
       ├══ BARRA FIXA ═════════════════════════════════┤
       │ [ Concluir ] amarelo   [ Compartilhar a semana ] │
       └──────────────────────────────────────────────┘
```

**Presilha travada:**
- desenho: retângulo `trava #5b6169` de 10×40 com 2 px de `cromo-claro` em cima
- hoje fica no fim da barra; ao travar, encosta na última anilha (de x = fim para x = última anilha + 2 px)
- aberta (semana não fechada): como hoje
- **Fechada**: a barra inteira de 88 px ganha um brilho fixo de 1 px `cromo-claro` em cima, sem animação contínua

### 11.3 Coreografia (na capa, depois da sequência do §8.5)

| t (ms) | Elemento | O quê | Duração e curva |
|---|---|---|---|
| 780 | Anilha do dia | `anilha-entra` | 520 |
| 1.300 | Presilha | `presilha-trava` (desliza 28 px e trava com recuo de 2 px) | 360, `--ease-trava` |
| 1.580 | Vibração | `[15,30,15]`, o "clique" da trava | — |
| 1.300 | "SUA SEMANA" → "SEMANA FECHADA" | troca de texto com `animate-stamp` | 260 |
| 1.300 | "2 de 3" → "3 de 3" | `AnimatedNumber` de 2 para 3 | 460 |
| 1.660 | Folha da 1ª vez | `rise` | 420 |
| ~2.080 | — | fim | — |

Passa de 1,4 s por ser o evento mais raro, mas nada bloqueia: a barra fixa responde desde t=0.

**No Hoje:** a anilha nova já entra (`novaHoje`). Com a semana fechada, a presilha aparece **já travada**, sem
animação: a celebração foi na capa e não se repete.

**Movimento reduzido:** presilha travada, texto final, folha visível.

### 11.4 Textos (duas variações)

| Lugar | A | B |
|---|---|---|
| Piso | "SEMANA FECHADA · 3 de 3" | "SEMANA COMPLETA · 3 de 3" |
| Folha da 1ª vez, título | "PRIMEIRA SEMANA FECHADA" | "A PRIMEIRA SEMANA ESTÁ NA CONTA" |
| Corpo, com ficha | "Os três treinos da ficha, de segunda a domingo. Segunda tem Treino A, com as cargas que você fez hoje." | "Três de três. Na segunda, o A volta com as cargas de hoje." |
| Corpo, com personal (próxima ação) | "Camila recebe isso quando você enviar. Segunda tem Treino A." | "Envie para Camila: ela acompanha a semana." |
| Marco de 4 semanas (linha na capa) | "4 semanas seguidas. Um mês de ficha cumprida." | "Quatro semanas sem falhar uma." |
| 8 semanas | "8 semanas seguidas." | "Dois meses de ficha." |
| 12 semanas | "12 semanas seguidas. Hora de falar com Camila sobre ficha nova." (com personal) / "Hora de pensar numa ficha nova." (sozinho) | "Três meses. Ficha nova?" |
| Semana não fechada, último dia (domingo) | nada. **Sem lembrete culpado** | — |
| Hoje, legenda | "Meta da semana batida" (já existe) | "Semana fechada" |
| Pausa (P2) | "Pausar a sequência" · "Volto em [1 semana / 2 semanas]" | "Vou ficar fora" |

A linha de 12 semanas aponta para a revisão da ficha. É uma próxima ação útil, ligada ao trabalho do personal, e não
uma medalha.

### 11.5 Com personal × sozinho

| | Com personal | Sozinho |
|---|---|---|
| Próxima ação da folha | "Enviar para Camila" (a ação da barra já é essa) | "Segunda tem Treino A." (informação, sem botão) |
| Rascunho para o personal aprovar (PDF p. 4) | **Próxima etapa, não agora:** a semana fechada vira gatilho para o personal ver "Beatriz fechou a 1ª semana" no painel. Precisa do canal de volta, que no beta é o link | — |
| Meta | `programDaysPerWeek` da ficha do personal | `profileDaysPerWeek` (`weekGoal` já escolhe) |

### 11.6 Estados

| Estado | Comportamento |
|---|---|
| Sem meta (sem ficha nem dias no perfil) | Não existe "fechar". O piso mostra "3 treinos na semana" e nada de presilha |
| Mais treinos que a meta (4 de 3) | Fecha no 3º. No 4º: "SEMANA FECHADA · 4 de 3", presilha já travada, sem animação |
| Treino parcial | Conta para a meta pela regra de hoje? **Verificar `weekGoal`**. Se conta, o parcial pode fechar a semana com o selo REGISTRADO. Recomendo que conte (a sequência perdoa) **[HIPÓTESE]** |
| Sequência quebrada | Sem tela de perda. "Semanas seguidas" volta a 1 sem comentário |
| Offline | Local |

### 11.7 Medição de uso

- **Novo:** `semana_fechada {primeira: boolean, meta: 1..7, sequencia_faixa: "1" | "2-3" | "4-7" | "8-11" | "12+"}`, disparado uma vez, na capa.
- **Novo (P2):** `sequencia_pausada {semanas: 1 | 2}`.
- Frequência de treino é dado de atividade, que o `workout_completed` já envia. Não é dado de saúde.

### 11.8 Onde no código

- `src/lib/hooks.ts` (linha 187, `weekGoal`) e `src/lib/domain/progression.ts` (`weekStreak`): funções puras novas, com teste:
  - `semanaFechouAgora(sessions, sessaoAtual, meta)`
  - `primeiraSemanaFechada(sessions, meta)`
  - `marcoDeSequencia(n)`
- `src/components/treino-visual.tsx`: `BarraDaSemana` com `fechada` e `travaNova` (presilha animada só com `travaNova`).
- `src/app/(painel)/hoje/page.tsx`: legenda "Semana fechada" e presilha estática.
- `src/app/(painel)/sessao/capa-do-treino.tsx`: folha da 1ª vez e linha de marco.

---

## 12. Medição de uso: quadro único

Regra: só booleanos, enumerações e faixas. Nada de saúde, nome, telefone, e-mail, carga, texto digitado ou id.

| Evento | Props | Situação |
|---|---|---|
| `session_feature_used` | `feature` + `descanso_campo_aberto` / `descanso_campo_recolhido` / `serie_marcada_no_campo` | ampliar a enumeração |
| `pr_achieved` | `count`, `live`, **`tipo`** | ampliar |
| `treino_card_opened` | `origem` | novo |
| `treino_card_shared` | `formato`, `cargas`, `personal`, `resultado` | novo |
| `ficha_link_shown` | `treinos_n`, `tem_recado`, `tem_dieta`, `ios_browser` | novo |
| `semana_fechada` | `primeira`, `meta`, `sequencia_faixa` | novo |
| `sequencia_pausada` (P2) | `semanas` | novo |

Cada evento novo entra em `EventName`, `StrictEventProps`, `EVENT_PROPS` e `ALLOWED_PROPS`, com teste no padrão de
`analytics.allowlist.test.ts`.

`summary_viewed` já existe, mas é de outra superfície (questionário): não reaproveitar.

---

## 13. Mapa de arquivos

| Arquivo | Mudança | Momento |
|---|---|---|
| `src/app/globals.css` | tokens `--ease-assenta`, `--ease-trava`; keyframes `carimbo-capa`, `presilha-trava`, `campo-sobe`, `faixa-entra`, `risca`, `molde-sobe`, `pulso-fim` | todos |
| `src/app/(painel)/sessao/page.tsx` | orquestração; `celebrateRecord` com guarda de dor e marca anterior; foco no fim do descanso; rodapé só no modo recolhido; `Summary` → capa | a, b, c |
| `src/app/(painel)/sessao/campo-do-descanso.tsx` | novo | a, b |
| `src/app/(painel)/sessao/capa-do-treino.tsx` | novo | c, f |
| `src/app/(painel)/sessao/compartilhar-treino.tsx` | novo (preview) | d |
| `src/components/treino-visual.tsx` | `Carimbo`, `FichaCarregada`, `BarraDaSemana{fechada, travaNova}` | c, e, f |
| `src/components/brand.tsx` | `BarbellView` com a prop `anilhaNova` (para o recorde de carga) | b |
| `src/components/record-mark.tsx` | sem mudança | b |
| `src/app/abrir/page.tsx` | topo de borracha, barra carregada, esqueleto com a altura | e |
| `src/lib/domain/rest.ts` | `proximaDoCampo` | a |
| `src/lib/domain/progression.ts` | `melhorMarcaAnterior`, `semanaFechouAgora`, `primeiraSemanaFechada`, `marcoDeSequencia` | b, f |
| `src/lib/domain/session-flow.ts` | `seloDoTreino` | c |
| `src/lib/cartao-treino.ts` | novo: `conteudoDoCartao`, `desenharCartao` | d |
| `src/lib/share-file.ts` | novo: extraído de `transfer-client.ts` | d |
| `src/lib/analytics.ts`, `src/lib/analytics-props.ts` | eventos e props | todos |
| `src/app/(painel)/hoje/page.tsx` | presilha estática, legenda | f |

---

## 14. Testes a escrever (vitest, sem rede)

1. `seloDoTreino`:
   - 24/25 → PAGO
   - 12/25 → REGISTRADO (limiar de 0,5)
   - sem `plannedSets` e sem ficha → TREINO LIVRE
   - sem `plannedSets` e com ficha → PAGO
2. `celebrateRecord` (extrair para uma função pura `deveComemorar(log, i, doneSet, prior, celebrated)`):
   - com `pain` → falso
   - segundo recorde no mesmo exercício → falso
   - primeiro registro → falso
3. `melhorMarcaAnterior`: reps com a mesma carga, carga, tempo e ajuda. Sem histórico → null (e a marca antiga não aparece).
4. `proximaDoCampo`:
   - série seguinte
   - troca de exercício
   - grupo (bi-set)
   - nenhuma pendente → null
5. `conteudoDoCartao`:
   - com qualquer combinação de opções, nunca tem peso, medidas, fotos, dieta, dor, nota, sentimento ou nome do aluno
   - com `cargas: false`, nenhuma string tem `kg` nem ` t`
   - com `personal: false`, nenhuma string tem o nome do coach
6. `compartilharArquivo`:
   - `canShare` falso → download
   - `AbortError` → `cancelado`, sem download
   - outro erro → download
7. `semanaFechouAgora`:
   - 2 de 3 → 3 de 3 → verdadeiro
   - 3 de 3 → 4 de 3 → falso
   - sem meta → falso
   - virada de semana no domingo para segunda (fuso do aparelho)
8. `primeiraSemanaFechada`: só a primeira; depois de quebrar a sequência, não é "primeira" de novo.
9. Medição de uso: cada evento novo passa na lista permitida, e uma prop fora dela é descartada.
10. No navegador (roteiro com a guarda), a 360×640 e a 390×844:
    - o botão de /abrir dentro da primeira tela
    - campo do descanso sem rolagem
    - capa sem sobreposição do carimbo com o molde
    - foco no h1 da capa
    - `prefers-reduced-motion` com o estado final

---

## 15. Onde discordo do PDF e do estudo anterior

1. **PDF, "timer fixo".** Discordo de que o timer deva ser só fixo. Uma faixa fixa desperdiça os 25 a 35 min de descanso em que o aluno olha para o celular. Proponho o campo inteiro que **recolhe** para a barra fixa: o timer fixo continua existindo, mas não é o padrão.
2. **PDF, "Anterior | Meta | Feito na mesma linha".** Concordo com a ideia e mudo o lugar. Ela vai para o campo do descanso, com steppers de 56 px, e não para a linha da lista, onde a 360 px as três colunas e o ✓ apertariam os alvos para menos de 44 px. **[ESTIMADO]**
3. **PDF, check-in semanal com rascunho para o personal aprovar.** Concordo. É a próxima etapa depois da "semana fechada" (§11.5), mas não cabe neste lote: exige o canal de volta, que no beta é o link.
4. **PDF, o repositório.** O PDF diz que o repositório é o blog estático. Não é: o app é Next.js em `/home/user/shape-real/app`. Os comandos e prompts do PDF não foram executados.
5. **Estudo anterior, "6.330 kg = 253 anilhas de 25" como herói do cartão.** Discordo em parte. É abstrato, exige explicação, e volume é carga, que deve ser opt-in no cartão (privacidade). No máximo, vira uma linha secundária da capa quando "Mostrar cargas" estiver ligado. O herói é o carimbo e a semana.
6. **Estudo anterior, chegada com campo vermelho de A.** Discordo. O vermelho significa "Treino A" no sistema inteiro, e pintar a chegada de vermelho diz "isto é o A". O topo de borracha com as três anilhas ensina o código inteiro e repete a primeira dobra da landing.
7. **Estudo anterior, "recorde ao vivo" como faixa no rodapé.** O caminho está certo, mas a duração (2,5 s) está errada. O recorde fica o descanso inteiro.
8. **Estudo anterior §8, "PAGO" gíria demais?** Não decido por gosto. Proponho a variação "NA CONTA" por personal (§8.7), que continua o "Treino na conta." que já está no app.
9. **DESIGN.md, "fim do descanso em `warn-fill`".** No campo do descanso, o amarelo de alerta colide com o Treino C. O fim usa a cor do próprio treino e o botão cheio. O `warn-fill` fica só na barra recolhida.

---

## 16. Riscos

1. **"PAGO" pode soar informal** para um personal premium. Mitigação: a variação "NA CONTA" por personal.
2. **"PAGO" com 13 de 25 séries.** O limiar de 50% é a regra do app, mas "PAGO" é uma palavra mais forte que "Treino na conta". Mitigação: o "13 de 25 séries" fica colado no carimbo. Se o piloto estranhar, usar REGISTRADO abaixo de 80% só no carimbo (seria uma segunda regra, contra a R3-16: decisão do dono).
3. **Campo do descanso cobrindo a lista:** quem gosta de olhar o treino todo pode se irritar. Mitigação: "Ver a ficha" lembrado no aparelho e medido (`descanso_campo_recolhido`).
4. **Web Share de arquivo varia** por navegador e versão (as páginas do web.dev divergem nas versões do Safari). O navegador interno do Instagram e do WhatsApp pode não ter `share` com arquivo. Mitigação: cadeia de alternativas e teste em aparelho.
5. **Ativação do toque expirando** se a geração não estiver pronta. Mitigação: pré-geração e o botão "Compartilhar agora".
6. **Linha do personal ligada por padrão:** o aluno pode não querer expor o personal, e o personal pode não querer aparecer em post ruim. Mitigação: interruptor visível no preview. Decisão do dono.
7. **Celebração demais cansa.** A série tem dezenas por treino. Mitigação: a tabela de raridade (§4.3) e nenhum efeito novo na série.
8. **Vibração em aparelho no bolso ou na mão de outra pessoa:** baixo risco, só no Android.
9. **Desempenho:** a capa tem várias animações simultâneas (clip-path e transform). Em Android de entrada, `clip-path` animado pode custar quadros. **[HIPÓTESE]** Mitigação: animar com `transform: scaleY` num pseudo-elemento se o perfil mostrar queda.
10. **Férias zeram a sequência:** quem volta vê "1 semana". Mitigação P2: a pausa.

---

## 17. O que não deu para ver ou conferir

- **Páginas recusadas pela rede:** hevyapp.com e developers.facebook.com (caso Meta/Hevy, +42%). Usei os trechos dos resultados de busca.
- **Nike Run Club:** nada encontrado nesta rodada.
- **Prêmio de design da Apple para o Gentler Streak** (citado no estudo anterior): não conferido.
- **Zonas seguras do Instagram Stories** (≈250 px em cima e ≈340 px embaixo): de memória.
- **Comportamento real do Web Share com arquivo:**
  - em iPhone (Safari e navegador interno do Instagram e do WhatsApp)
  - em Android com WhatsApp e Instagram como destino
  - não houve teste em aparelho
- **Bloqueio do `navigator.vibrate` antes do primeiro toque no Chrome** e ausência da API no iOS: de memória, coerente com o enunciado.
- **Problemas de SVG → canvas com fonte no Safari:** de memória.
- **Tempo de geração em Android de entrada real:** só simulei CPU 4× mais lenta no Chromium do desktop.
- **No código, não conferido:**
  - se `celebrated` libera o exercício ao desmarcar a série
  - se `weekGoal` conta treino parcial
  - a ordem exata gravar → resumo em `finish()`
- **Leitores de tela reais** (TalkBack, VoiceOver) nas regiões vivas propostas: não testado.
- **Contraste do foco sobre os campos de cor:** não medido em navegador.
- **Uso de "tá pago" em campanhas da TotalPass e da Smart Fit:** vem do estudo anterior, não reconferido.

---

## 18. Ordem de entrega sugerida

| Prioridade | Item | Esforço | Por quê |
|---|---|---|---|
| P0 | Guarda de dor em `celebrateRecord` | P | Correção de comportamento: comemora com dor marcada |
| P0 | Capa do fim do treino (c) com o selo honesto e as linhas de recorde legíveis | M | O maior momento do app é hoje a tela mais genérica (1,01:1) |
| P0 | Campo do descanso (a) | G | É onde o aluno passa a maior parte do tempo olhando o app |
| P0 | Recorde dentro do descanso (b) | M | Depende do (a). 2,5 s é pouco |
| P1 | Tokens e keyframes (§5.1) | P | Base de todos. Entra junto com o primeiro |
| P1 | Cartão de compartilhar (d) | M | Laço de aquisição. Depende da capa |
| P1 | Chegada /abrir (e) | P–M | Primeira impressão, e ensina o código das cores |
| P1 | Semana fechada com presilha (f) | P–M | Depende da capa |
| P2 | Marcos de 4, 8 e 12, cartão da semana, pausa da sequência | M | Retenção de longo prazo. Decisão do dono sobre a pausa |
| P2 | Selo "PAGO / NA CONTA" por personal | P | Depende da resposta do piloto |

---

## Anexo: como rodar o que está aqui

```bash
SP=<rascunho>
# app no ar, só demonstração, medição bloqueada
NODE_OPTIONS="--require $SP/live-mb/guarda.js" BLOCK_INGEST=1 node $SP/estudo2/out/momentos-roteiro.js
# protótipos (servidor local na pasta out/, porta 8765) e render dos PNGs
cd $SP/estudo2/out && python3 -m http.server 8765 &   # em outro terminal
node $SP/estudo2/out/momentos-render.js
```
