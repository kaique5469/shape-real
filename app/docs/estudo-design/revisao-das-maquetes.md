# Revisão de montagem · 11/12/2026

Revisei as quatro áreas (aluno, momentos, personal, miolo) lado a lado e corrigi tudo numa leva só. Depois disso, cada render.js rodou uma vez. Personal e momentos rodaram uma segunda vez, só para dois ajustes de acabamento: a largura do desktop e o h1 de 32 px no Safari.

Atenção: o render.js de cada área reconstrói o telas.html a partir das fontes. Por isso as correções estão nas fontes, não no telas.html:
- aluno, momentos e miolo: `_area.css` e `_body.html`;
- personal: `src/area.css` e `src/body.html`.

Cada `_area.css` termina com um bloco comentado "revisão de montagem". O `<style>` do kit continua literal.

Os originais (fontes, telas.html e png) estão em
`<rascunho>/revtmp/backup/`.

## Peças compartilhadas que divergiam

- **Plaquinha com furo.** Em aluno, momentos e personal o furo de anilha encostava na letra e virava acento ("Ȧ"). Agora as quatro áreas usam a mesma regra:
  - `.pl{padding-top:6px}`;
  - na pl28 e na pl32, `padding-top:5px` e furo de 5 px a 2 px do topo.
- **Avatar de pessoa.** O avatar de uma letra só, em Big Shoulders, confundia com a letra de treino: o "C" da Camila ficava ao lado da plaquinha C, e o "B" da Beatriz ao lado da B azul. Agora são duas iniciais em Archivo 800, no círculo (CD, BL, MA, JP...). Isso vale para aluno, personal e o kit do miolo, que já diz "iniciais da pessoa, círculo".
- **Carimbo.** Havia quatro desenhos diferentes. Ficou um só:
  - linha de cima em Archivo 800 espaçado e caixa-alta;
  - palavra grande em Big Shoulders ("PAGO", "ENVIO INICIADO").

  Também saiu o carimbo do envio do personal, que dizia "ENVIO INICIADO · 09:14". Esse horário era inventado e brigava com "você registrou às 11:20". Agora o carimbo diz "FICHA DE BEATRIZ LIMA / ENVIO INICIADO", igual ao kit.
- **Letras da FichaCarregada.** No /abrir e na prévia do link estavam gravadas e sumiam na miniatura. No preview de envio do personal já eram letras a tinta. Agora as duas áreas usam a mesma tinta: branco no A e no B, iron no C.
- **Balão do WhatsApp.** O ícone `zap` do aluno virou o balão do kit, o mesmo que o personal usa.
- **Datas.** Todas seguem o formato "sex., 11/12", com ponto. O miolo tinha 14 ocorrências de "sex, 11/12".

## Números e nomes que divergiam da demonstração

| Onde | Antes | Agora | Por quê |
|---|---|---|---|
| aluno · Hoje continuar | 1 de 25 séries · começou às 10:42 | 4 de 25 séries · começou às 10:05 | Às 10:42 ela não teria feito 52 min e enviado às 10:58 |
| aluno · recorde anterior | sex., 04/12 | sex., 13/11 | 04/12 é o 50 kg × 6 da última vez; a escada da Evolução põe o recorde anterior em 13/11 |
| aluno · trilho da ficha | (sem "válida") | Camila · válida até 15/01 ("válida" some em 360 px) | Validade da ficha visível |
| momentos · /abrir | Recado de Camila | Recado da Camila | Igual ao resto do app |
| momentos · já está aqui | Nada mudou desde 11/12. | Nada mudou desde a última vez que você abriu. | 11/12 é hoje |
| personal · fila | horários soltos | Mandou o treino B às 10:58 · Você registrou às 11:20 · 1 recorde | Dados da demonstração |
| personal · aluno | — | Às 10:58 · você registrou às 11:20 | Idem |
| personal · /receber "Como foi" | Normal | Puxado | A folha de finalizar marca Puxado |
| personal · Beatriz | 4 semanas seguidas · 1 recorde em 30 dias | 7 semanas seguidas · 1 recorde na semana | Batem com o histórico do miolo |
| personal · Sofia | último treino sex., 04/12 | dom., 06/12 | 04/12 contradizia a contagem "2 sem notícias" |
| miolo · séries do treino B | cargas próprias | Remada 52,5 × 6·6·6·5; Remada baixa 45 × 10·10·10; Pulldown 20 × 12·12·12; Rosca direta 27,5 × 10·10·9 | Iguais às do personal; o total continua 6.330 kg |

Conferidos e certos:
- Ficha e treinos: Hipertrofia ABC até 15/01; B com 8 exercícios, 25 séries e cerca de 55 min; "1 de 3" antes e "2 de 3" depois.
- Sessão: Remada curvada, série 2 de 4, última vez 04/12 50 kg × 6,6,6,5, relógio 18:42, recorde 52,5 × 6 (antes 50 × 6).
- Fim do B: 52 min, 25/25, 1 recorde, 6.330 kg, "+410 kg desde o último treino B (04/12)".
- Treino C: dom. 13/12, 47 min, 18/18, "Primeira semana fechada".
- Fila do personal: Marcos "marcou dor no treino A de 09/12"; Juliana 9 dias; Rafael vence em 3 dias.
- Dieta: plano de Ana Souza registrado por Camila em 02/12; 1.650 kcal; 126 g; almoço 12:30.
- Camila Duarte, CREF 000000-G/SP.

## Regras do sistema

- **Big Shoulders, no máximo três tamanhos por tela.** Medido com Playwright em todas as telas:
  - aluno: 24/36 mais o molde; Sessão com 22 mais um destaque;
  - momentos: capas 88/36/24 mais o molde; /abrir 22/40/28 (32 no 07 e no Safari);
  - miolo: 2 a 3 tamanhos;
  - personal: 40/24/17, e 52/24/17 no desktop.

  A exceção está nas ressalvas.
- **Amarelo:** não encosta em borracha, não aparece como texto sobre claro e não vira botão. Conferido.
- **O "20" moldado:** não existe. O numeral moldado é sempre a letra do treino.
- **Ferramentas:** nenhuma tem cor de anilha. O balão do WhatsApp é verde #12843f, separado da anilha D.
- **Alvos de toque:** nenhum abaixo de 44 px. As ações de série têm 56 px ou mais.
- **Texto cortado ou vazando.** A tabela do personal no desktop passava de 1280 e cortava a coluna da direita ("semana de 07/" e as setas). Corrigido:
  - barra lateral de 200 px;
  - margem de 28 px;
  - coluna da fila de 340 px;
  - vão de 24 px;
  - células com 8 px.

  Com isso a tabela cabe e "Marcos Antunes" não quebra linha. Os únicos "vazamentos" que sobram são decorativos: o molde da letra, o ladrilho 8 sob o esmaecido e o texto sr-only.
- **Safari do iPhone:** h1 de 32 px também no estado longo do /abrir (decisão final), igual ao 07.
- **Cara de template ou de app de jogo:** nada encontrado. O que mais puxava para "jogo" era a plaquinha com acento e o avatar-letra; os dois saíram.

## Folhas montadas

Pasta: `<rascunho>/maquetes/folhas/`

Montagem:
- fundo #e7e9e3, vão de 48 px, legenda curta acima de cada tela e título no topo;
- texto em DejaVu Sans e imagens em 2x;
- a 360 px sempre ao lado da 390 px correspondente;
- nas telas inteiras, um traço à esquerda marca 844 px, onde termina a primeira tela de dobra.

1. `1-aluno-hoje-e-sessao.png` (3396 × 7636): Hoje para começar, continuar e feito, mais a Sessão, o ajuste, o descanso, o fim do descanso e o recorde ao vivo, com as variantes de 360 px.
2. `2-fim-do-treino-e-cartao.png` (4656 × 4420): a folha de finalizar, as capas PAGO dos treinos B e C, o cartão stories e o feed 4:5, com as conferências de área segura.
3. `3-chegada-da-ficha.png` (3336 × 3780): a prévia do link em 1200 × 630, a prévia na conversa e o /abrir (chegada, já está aqui em 360, Safari em 390 e 360).
4. `4-personal.png` (3456 × 7657): alunos em 390 e 360, /receber, página da aluna, envio da ficha e envio iniciado, dieta, placar de segunda e a tela de alunos no desktop em 1280.
5. `5-miolo.png` (3396 × 6968): Histórico (fechado e com treino aberto), Evolução (390, inteira e 360), Dieta da aluna e Conta da aluna e da personal.
6. `6-kit.png` (2720 × 9311): o kit do miolo inteiro, de 1264 px. Inclui plaquinha, recorde, linha de ficha, cabeçalho, lombada, abas, botões, menu, NumeroPlaca, sem internet, toast, vazio, esqueleto, carimbo, placar, folha de baixo e escala tipográfica.

## Ressalvas que ficaram

1. **Botão no Safari do iPhone.** O botão "Salvar no meu celular" termina em y 577 em 390 px e em y 639 em 360 px. Isso fica acima do alvo de 480 px da crítica. As barras do Safari foram desenhadas, mas não medidas num iPhone real: é hipótese até ter aparelho na mão. Saídas possíveis: encurtar o aviso de colar ou subir o botão para antes do aviso.
2. **Capa sem variante de 360 px.** "Compartilhar imagem" não cabe ao lado de "Concluir sem enviar". Falta decidir entre empilhar os dois ou encurtar para "Compartilhar".
3. **Envio da ficha (personal 05).** A medição conta quatro tamanhos de Big Shoulders: 40/32/24/17. Mas o 17 é a placa dentro da prévia, e parte do conteúdo fica sob o véu. Na tela visível sobram três. Não mexi porque a prévia é um retrato fiel do cartão.
4. **Marca.** No quadro, o kit separa as palavras com espaço ("SHAPE · REAL") por causa do `gap` do `.logo`. Nos cartões e no rodapé está colada ("SHAPE·REAL"). Não mexi, porque o `.logo` é peça compartilhada do kit e o `<style>` do kit fica literal. Precisa de decisão no kit.
5. **Presilha da capa C.** É metal cinza-escuro encostando na anilha C amarela. Aceitei porque não é borracha, mas vale um olhar.
6. **Dados inventados para fechar a conta.** Não estão na demonstração e ficaram como estão:
   - "7 semanas seguidas" (vem da escada inventada do miolo);
   - os outros seis alunos da turma, com datas e estados;
   - as cargas que somam 6.330 kg;
   - os pontos da escada da Evolução;
   - as refeições além do almoço;
   - o recado "Foco na postura da remada hoje." de 10/12.
7. **Horários da dieta.** No personal estão em texto Archivo; para a aluna, em placa iron. Deixei a diferença porque uma é ferramenta e a outra é a vista da aluna. Se for para unificar, a placa vale para os dois.
8. **Ressalva 11 dos momentos** (letras gravadas que sumiam na prévia): resolvida com as letras a tinta.
