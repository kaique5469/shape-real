# Decisões finais da direção sobre a crítica (11/12/2026)

Fonte: `plano-de-design.md` (o plano) + `critica.md` (a crítica). Onde este arquivo fala, ele vence os dois.

## Aceitas como a crítica propôs

1. **Treino C sem preto encostado (a1).** A regra do amarelo deixa de ser por área e passa a ser por **vizinhança**: um campo amarelo nunca contém peça borracha. Na capa e no cartão do C, o piso e a faixa de recorde são **giz `#f1f2ee` com tinta iron** no lugar da borracha. Os 16 px de giz entre o campo e a moldura continuam. Toda rodada captura o **treino C** de propósito.
2. **Molde = letra (a2).** No app, o numeral moldado é sempre a **letra do treino** (B, C…), nunca "20". O peso só aparece onde é carga de verdade (`BarbellView`, "15 + 2,5 por lado").
3. **"PARA HOJE" sem campo azul (a3).** Vira `SecaoCabecalho` (régua iron 2 px + Big Shoulders 24) com folha papel. Só a **1ª pendência** tem o botão cheio do WhatsApp (56). As outras são `Linha` de 64 px com ação de 44. O azul fica para o treino B.
4. **R1 dividida (a4).**
   - R1a já: contraste, `NumeroPlaca`, vagas `#858c96`.
   - R1b (moldura neutra: pílula giz, abas, selo cromo) sai **no mesmo deploy** da primeira superfície que soma cor com significado.
   - A regra (g) vale em todo `src/app` e `src/components`, menos `landing/` e `(site)/`, com lista de exceções nomeadas (são 18 arquivos hoje).
5. **"Linha de ficha", não lista de iOS (a5).**
   - O valor fica à direita em Archivo tabular, alinhado.
   - O chevron só aparece em navegação, nunca em linha que abre folha de baixo.
   - A plaquinha ganha o **furo central de anilha**: um círculo de ~6 px no centro de cima, na tinta do fundo a 35%. Isso a tira do "avatar de letra".
6. **Capa mais calma (a6).**
   - "Como foi" **sai da capa** e fica na folha de finalizar, antes dela, como hoje. Assim vai junto no envio.
   - A capa fica com quatro superfícies: campo, carimbo, piso da semana e barra fixa de envio. A faixa de recorde fica só quando houver recorde.
   - "Primeira semana fechada" vira uma linha na própria capa, sem folha por cima.
   - O seletor de treino do Hoje **sai do campo** e vira um trilho giz acima dele (plaquinhas de 44, a ativa com anel iron de 2 px).
7. **Teclado (b1), com um ajuste meu.**
   - O toque na célula de carga ou reps abre a **faixa de ajuste sem teclado**, logo abaixo da linha, com "−5 · −2,5 · +2,5 · +5 · Digitar" (halter "−2 · −1 · +1 · +2 · Digitar"; reps "−1 · +1 · Digitar").
   - "Digitar" troca a faixa pelo teclado numérico: a faixa some, o campo ganha foco e o rolar nativo resolve.
   - Com foco num campo, o rodapé e a faixa do descanso recolhem (160 ms) e o relógio do descanso vai para o cabeçalho.
   - Setas ↑/↓ no campo para teclado físico. A faixa só com `pointer: coarse`.
   - Feito quando: testado em 1 iPhone (Safari e app instalado) e em 1 Android com Chrome.
8. **Fila honesta (b2).**
   - "Responder {aluno}" é o primário de `/receber`, onde o personal está quando o treino chega.
   - A fila do piloto tem **5 tipos**: dor, treino registrado sem resposta, sem notícias, ficha vencendo e sem ficha.
   - O texto diz "Treinos que você registrou e ainda não respondeu".
9. **Prévias estáticas (b3).** `opengraph-image.png` + `.alt.txt` estáticos em `/abrir` e `/receber`, porque o `ImageResponse` não lê woff2.
10. **iPhone no Safari no `/abrir` (b4).** É o 9º estado, com o `ColarNoAppCard` em linha, sem fundo azul, entre o h1 e a barra.
11. **Prefixos (b5).** As chaves novas usam `sr:v1:anterior:*` e `sr:v1:resposta:*`, com teste em conta-apagar.
12. **Pequenas (b6).** `cobertura` vira teste em Node no repositório; `packedAllFromText` é HIPÓTESE no iOS; `requestIdleCallback` com a reserva de `pwa.tsx`.
13. **Textos que cabem a 360 (c1).**
    - `BotaoDaVez`: "Série 2 de 3" em `meta` na linha de cima e "Feita · 52,5 × 6" no botão.
    - "Última" em duas linhas na célula ("102,5" sobre "× 10").
    - "(por halter)" vai para a linha de meta do exercício.
    - h1 de 32 px nos estados longos do `/abrir`.
    - Campo do Hoje: "EM ANDAMENTO" vira sobrelinha (`coluna` 12) acima de "TREINO B".
14. **Alvos por categoria (c2).** Ação de série (✓, faixa de ajuste, botão da vez, descanso) ≥ 56. Navegação e secundárias ≥ 44 com 8 px de folga. Linha da série de **64 px** com ✓ de 56.
15. **iPhone (c3).**
    - O aviso confiável é visual: faixa iron "BORA: SÉRIE 2." e relógio no cabeçalho quando a faixa recolhe.
    - `navigator.audioSession.type = "playback"` onde existir.
    - Nunca prometer vibração em texto.
    - Vibrações que ficam: série 30 ms (existe), fim do descanso `[180,80,180]` (existe), carimbo da capa `[120]` e presilha `[15,30,15]`. Sai a vibração do recorde ao vivo (o carimbo da capa já celebra).
16. **Contraste (c4).** Vagas e chips usam contorno `#676e78` sobre giz (4,58:1) ou fundo papel. A régua "por vir" usa giz a 45%. Valores corrigidos: branco 80% dá 3,76 no vermelho e 3,64 no verde.
17. **Teclado físico (c5).** Setas no campo, faixa só com toque.
18. **Autorização no `/abrir` (d1, ALTA).** A linha "Ao salvar, você autoriza guardar neste celular seus dados de treino e saúde enviados por {personal}." fica em `rotulo` 14 iron **logo acima** do botão, em todos os estados que gravam. Tem teste de render.
19. **Nenhuma pergunta de saúde nova (d2, ALTA).**
    - O fechamento leva só o que já existe ("Vai junto: dor marcada no treino A de 09/12", calculado).
    - Itens de conteúdo de saúde novo ficam marcados "bloqueado pelas decisões 4 e 5": fichas de orientação, medidas caseiras e séries de aproximação.
    - A R0-D sai sem as fichas de orientação, só com campo livre do personal.
20. **Dieta (d3).**
    - Aviso sem citar lei: "Plano alimentar e metas são com o nutricionista. Aqui você registra o plano que ele passou."
    - Procedência no aluno: "Registrado por Camila (personal) a partir do plano de Ana Souza (nutricionista), 02/12".
    - Número editado depois do registro marca "editado em {data}".
    - O cardápio automático de quem treina sozinho (P1-6) volta para a R0-D, escondido até revisão.
21. **Analytics (d4).** O tipo da fila é uma enumeração fechada sem saúde (`treino`, `ausencia`, `ficha`, `fechamento`, `outro`). `food_logged` vira um contador diário.
22. **Nome da personal no cartão (d5).** Desligado até a personal ligar "Meu nome no cartão dos alunos" na assinatura dela.
23. **CREF (d6).** A demonstração usa "CREF 000000-G/SP" (impossível). A leitura de tela diz "CREF informado por {nome}".
24. **Fotos do relatório desligadas por padrão (d7):** `report-view.tsx:53` passa a `useState(false)`. Entra na R0.
25. **Medidas (e2, f1–f10).**
    - Cota: projeção medida (iPhone cheio em ~15 semanas com 20 alunos × 3 treinos), com `storage_band` como portão.
    - Eventos reais: `workout_started` e `workout_completed`.
    - Cartão: meta revista pelo PNG de 84–88 ms com CPU 4×.
    - Área segura 3:4 no cartão 4:5.
    - Rascunhos de resposta só com fatos (saem "Na próxima, comece pelo…" e "Vou ajustar a ficha…").
    - Sem A/B nem meta percentual no piloto (e3).

## Decididas de outro jeito

26. **Carimbo: "PAGO" para todo treino finalizado.**
    - A linha de cima do carimbo diz "TREINO B" ou "TREINO LIVRE"; a palavra grande é sempre "PAGO".
    - As séries ficam **fora** do carimbo ("13 de 25 séries").
    - Sai o "REGISTRADO" (não cabe e julga). "FEITO" é o substituto se a hipótese 1 (ler "PAGO" como pagamento) falhar no piloto.
    - Por quê: "tá pago" é a cultura da academia, cabe no carimbo e não julga treino parcial (Cor que Não Julga).
27. **`BarbellView` na Sessão continua com as cores das anilhas** e ganha o número em cada anilha. Recuso o cromo da crítica (a6.3).
    - Na academia, a cor da anilha É o peso (padrão de competição), e essa é a peça mais reconhecível do sistema.
    - Ela fica dentro da folha do exercício, longe do cabeçalho na cor do treino.
28. **Ordem (e1).**
    - **Pré-piloto obrigatório (~5 dias de trabalho):** R0, R0-D (se o dono disser sim), painel primeiro no `/testar`, `/abrir` mínimo (autorização, "JÁ ESTÁ AQUI", prévia PNG), "Responder" em `/receber` e fotos do relatório desligadas.
    - **Recomendação:** como o piloto ainda não começou, fazer a Sessão e os momentos (R4 + R5) **antes** do primeiro personal, com teste em aparelho. Durante os 14 dias, a Sessão fica congelada.
    - O dono decide se começa o piloto logo depois do pré-piloto ou depois da R4 + R5.
    - R9 a R11 dependem da decisão do dia 14 (nuvem ou local).

## Para as maquetes

Nomes só da demonstração: Beatriz Lima (aluna), Camila Duarte (personal, "CREF 000000-G/SP"), Marcos Antunes, Juliana Prado, Ana Souza (nutricionista).

Datas na semana de 07–13/12/2026. Hoje é sexta, 11/12.
