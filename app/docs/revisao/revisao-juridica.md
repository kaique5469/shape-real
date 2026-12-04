# Revisão jurídica (LGPD) do Shape Real (beta)

**Para quem:** advogado(a) com prática em LGPD.
**Data do pacote:** 04/12/2026. **Versão do app:** rodada 4 (publicada em 04/12/2026; o número aparece no rodapé da tela
Conta), beta gratuito. Textos copiados do código da rodada 4 nessa data.
**Quem preparou:** a equipe técnica do app, sem formação jurídica. As referências a leis e resoluções abaixo são
pistas para você conferir, não conclusões nossas.

## Como responder

- Cada item tem **onde aparece**, o **texto de hoje** (o que está no app), a **proposta** quando ainda não está no app, o
  que o código faz de fato e uma **pergunta**.
- Nada do que está marcado como **proposta** vai para o app sem a sua resposta. Os itens marcados **No app desde a
  rodada 4** já estão no ar. Por decisão do dono em 04/12, por delegação: o recado do personal (J5), os dados novos da
  medição (J9), a limpeza do que vai para a medição (J9) e os textos de apagar e remover (J14, J15). No escopo da
  própria rodada 4: a mensagem pronta sobre dor e o registro da troca de exercício (os dois no J5). Os textos de apagar
  e remover só acrescentam aviso. A limpeza da medição não acrescenta dado, tira: sai a busca do endereço, fora os
  parâmetros de campanha `utm_*` (com ela, os códigos do aluno e da ficha e, depois de aceitar um convite, o nome do
  personal), sai o pedido de "feature flags", os identificadores de clique de anúncio vão mascarados, o termo buscado
  sai, os erros do servidor passam pela mesma limpeza e o cabeçalho Referer passa a levar só a origem do site. No
  navegador, ela vale em cada aparelho quando ele carrega a versão nova, sem data certa para todos (detalhe no J9). Ela
  se liga à Pergunta 4 do J9 (o que fazer com o que foi gravado antes). O recado, a mensagem sobre dor, a troca de
  exercício e os dados novos da medição **acrescentam dado**: o recado é um texto livre novo dentro do link, a mensagem
  sobre dor leva ao WhatsApp o exercício em que o aluno marcou dor e a data, a troca leva no link dos treinos o nome e o
  código do exercício da ficha que saiu (sem o motivo), e a medição leva chaves novas ao PostHog. Olhe esses quatro com
  mais atenção. Revise o texto no ar do mesmo jeito: o que voltar como "Muda para" ou "Tira" é aplicado numa rodada
  seguinte.
- Responda com uma de três: **Aprova** · **Muda para:** (escreva o texto novo) · **Tira**. Nas perguntas de
  múltipla escolha, marque a opção.
- Onde houver **[PREENCHER]**, é informação que só o dono tem; a lista completa está no fim.
- Marcas usadas: **LIDO** = conferido no código; **HIPÓTESE** = não conferido (depende de painel, contrato ou
  aparelho).

## O app em poucas linhas (o que importa para a LGPD)

- Beta gratuito, **sem conta e sem cadastro**. Cada pessoa usa no navegador do celular (pode instalar como app).
- Dois públicos: o **personal trainer** (cadastra alunos, monta ficha e dieta, recebe os treinos) e o **aluno** (ou
  quem treina sozinho).
- **Os dados ficam no navegador do aparelho** de cada pessoa (armazenamento local; fotos num banco do próprio
  navegador). No beta, o app não tem banco de dados no servidor com esses dados. (LIDO)
- A troca entre personal e aluno é um **link no WhatsApp com o conteúdo dentro do próprio link**, depois do "#".
  (LIDO)
- A **medição de uso** vai para o PostHog, com servidores nos EUA. (LIDO)
- A **conta na nuvem** existe no código, desligada; só o último bloco da política fala dela. A **IA** está desligada
  para o público.

| Onde o dado fica | O que fica lá | Quem vê |
|---|---|---|
| Navegador do aparelho | perfil, treinos, cargas, dieta, peso, medidas, fotos, limitações; no personal, também os alunos e as respostas do questionário | quem usa o aparelho |
| Arquivo da cópia de segurança | tudo acima, menos as fotos; arquivo comum, sem senha nem cifra (LIDO) | quem tiver o arquivo |
| Link no WhatsApp | ficha, dieta, recado do personal, treinos ou respostas do questionário (detalhe no J5) | quem tiver o link |
| Mensagem pronta sobre dor, no WhatsApp | o exercício em que o aluno marcou dor e a data, que o personal manda ao aluno (detalhe no J5) | quem tem a conversa |
| Texto da mensagem dos treinos (aluno para personal), no WhatsApp | fora do link, no texto visível: o exercício com dor e a data, sempre que o aluno marcou "Senti dor"; com até 3 treinos, também os exercícios, as cargas, o sentimento e a anotação do treino (texto livre) (detalhe no J5) | quem tem a conversa |
| Relatório de evolução (WhatsApp, texto copiado ou PDF) | frequência, cargas, peso e medidas no período; do personal, também o recado opcional; no PDF, também as fotos de antes e depois, se a pessoa não desmarcar (detalhe no J5) | quem recebe ou tem o arquivo |
| PostHog (EUA) | uso das telas e erros, com um código aleatório (detalhe no J9) | a equipe do app |
| Hospedagem (Vercel) | registro técnico de acesso às páginas; nunca a parte depois do "#" | a equipe do app |

---

## J1 · Controlador e contato

- **Onde:** página /privacidade, seção "Seus direitos". Nenhuma página do app diz quem é o controlador nem dá um
  contato. (LIDO: busca por "controlador", "contato" e "CNPJ" no código.)
- **Texto de hoje:**
  > Acesso, correção, portabilidade (exportação em planilha), anonimização e exclusão. Use a página Conta no app ou escreva para o contato do controlador.
- **Pergunta:** quem deve constar como controlador (o dono como pessoa física ou uma empresa), com quais dados
  mínimos, e onde (política, Termos, rodapé do site)?
- **Preencher:** controlador [PREENCHER]; canal para pedidos dos titulares [PREENCHER].
- **Sua resposta:**

## J2 · O papel do personal (dados dos alunos)

- **Fato (LIDO):** os dados dos alunos, inclusive o questionário de saúde, ficam no celular do personal. O app não
  recebe esses dados no beta: só fornece o programa que roda no aparelho e o formato do link.
- **Textos de hoje (política):**
  > No aparelho do personal: os alunos, as fichas, os treinos que eles mandaram e as respostas do questionário.
  >
  > Cadastro feito pelo personal. Limitações, peso, altura e medidas do aluno só são salvos quando o personal marca “O aluno autorizou registrar estes dados de saúde”. Ao marcar, o personal confirma que pediu e recebeu essa autorização do aluno.
  >
  > Para ver, corrigir ou apagar, peça ao personal: ele apaga em um toque.
- **Pergunta:** no beta, o personal é o controlador dos dados dos alunos dele? O Shape Real trata esses dados (como
  operador ou controlador) mesmo sem recebê-los? A política e os Termos precisam dizer isso e o que o personal deve
  fazer (pedir a autorização, atender o aluno)?
- **Sua resposta:**

## J3 · Encarregado (DPO) e canal do titular

- **Hoje:** não há encarregado nem canal indicado.
- **Pergunta:** é preciso indicar encarregado? A dispensa para agente de pequeno porte (Resolução CD/ANPD nº 2/2022,
  a conferir) vale para um app que trata dado de saúde? Se não houver encarregado, que canal basta?
- **Preencher:** nome e contato do encarregado, ou só o canal [PREENCHER].
- **Sua resposta:**

## J4 · Dado de saúde guardado no aparelho

- **Onde:** /privacidade, bloco "Beta neste aparelho".
- **Texto de hoje:**
  > No beta não há conta nem cadastro. O que você registra fica guardado no navegador deste aparelho:
  > - Perfil: nome, papel (aluno ou personal) e o que você preencher no seu perfil.
  > - Treino: fichas, séries, cargas, repetições e anotações.
  > - Dados de saúde (sensíveis): peso, medidas, percentual de gordura, fotos de evolução, dieta e limitações físicas que você informar.
  > - No aparelho do personal: os alunos, as fichas, os treinos que eles mandaram e as respostas do questionário.
  >
  > […] (aqui vem o parágrafo da medição de uso, "A medição de uso é a exceção: …", citado inteiro no J9)
  >
  > Os dados ficam neste aparelho até você apagar (Conta → Apagar dados deste aparelho) ou até o navegador limpar os dados do site. Não existe um prazo fixo de guarda: depende de você e do navegador. Quem usa este aparelho consegue ver o que está nele.
  >
  > A cópia de segurança é um arquivo com os seus dados, inclusive os de saúde (no aparelho do personal, também os dos alunos). Ela serve para levar tudo a outro aparelho. Guarde o arquivo com cuidado e não mande para outras pessoas. As fotos de evolução ficam só no aparelho: não entram na cópia.
  >
  > Apagar ou revogar respostas neste aparelho não apaga cópias de segurança feitas antes. Se uma cópia antiga for restaurada em outro aparelho, as respostas voltam. Apague as cópias antigas se não precisar delas.
- **Fatos (LIDO):** o app não tem senha própria; os dados e a cópia de segurança não são cifrados.
- **Pergunta:** o texto basta para o beta? Antes do uso comercial, é preciso alguma medida técnica (senha no app,
  cifra da cópia)?
- **Sua resposta:**

## J5 · Dado de saúde no link (#d=), no texto das mensagens e no relatório

- **Onde:** /privacidade, bloco "O que você manda pelo WhatsApp", e o texto de autorização do questionário (J7). O
  recado do personal fica no diálogo de envio da ficha; a mensagem sobre dor, na lista de alunos do personal; o texto da
  mensagem dos treinos, no diálogo de envio dos treinos do aluno; e o relatório, na página do aluno (personal) e na
  Evolução (aluno e quem usa sozinho) (detalhes abaixo).
- **Texto de hoje:**
  > Ficha, dieta, treinos e respostas do questionário vão dentro do próprio link, depois do “#”: o conteúdo não passa pelo nosso servidor. Quem recebe guarda uma cópia no celular dele e nas cópias de segurança que fizer.
  >
  > Desfazer o vínculo ou apagar os seus dados não apaga a cópia de quem recebeu. Para o que você já enviou, peça a quem recebeu.
  >
  > **Quem tiver o link consegue ler o conteúdo (vai compactado, sem senha). Não encaminhe a mensagem. Limpar a barra de endereço não apaga a cópia que ficou no WhatsApp.**
- **O que vai em cada link (LIDO nos esquemas do código):**

| Link | Quem manda | O que vai dentro |
|---|---|---|
| Ficha (/abrir#d=) | personal → aluno | nome, telefone e CREF do personal; do aluno: nome, sexo, ano de nascimento, altura, peso, nível de atividade, objetivo, nível, dias por semana, minutos por treino, equipamento e **limitações** (texto livre, até 1.000 caracteres); a ficha de treino; a dieta; exercícios e alimentos criados pelo personal. **No app desde a rodada 4:** um recado opcional do personal (texto livre, até 280 caracteres), com a data em que foi escrito. |
| Treinos (/receber#d=) | aluno → personal | nome do aluno; treinos com exercícios, cargas, repetições, anotações, sentimento, minutos e a marca **"Senti dor"**; peso e medidas. **No app desde a rodada 4** (entrou no escopo da própria rodada 4): quando a pessoa troca no treino um exercício da ficha, também qual exercício da ficha saiu (nome e código do exercício; o motivo da troca não é registrado). Com até 3 treinos, o texto da mensagem mostra o mesmo: "{exercício novo} (no lugar de {exercício da ficha})". |
| Pedido de questionário (/questionario#d=) | personal → aluno | nome, telefone e CREF do personal; nome do aluno; quais partes responder; até 3 perguntas escritas pelo personal (texto livre, até 100 caracteres cada); o tipo de atendimento (academia, casa, online, misto ou turmas), se é reavaliação e a opção de letra maior. |
| Respostas do questionário (/receber#d=) | aluno → personal | todas as respostas, inclusive as de **saúde** (doenças, remédios, dores, gestação), só se o aluno autorizou; as respostas às perguntas escritas pelo personal, junto com a pergunta (texto livre, até 300 caracteres cada); a autorização com data e versão do texto ("c1") e, para menor, o nome do responsável. Sem autorização, vai só a parte sem saúde. |

- **Códigos que vão em todo link (LIDO):** os quatro links levam também códigos internos, sem nome, para casar o
  conteúdo com o registro de cada aparelho. Em todos vão o código do personal e o do aluno, criados no aparelho do
  personal (o do aluno é o mesmo que está no endereço da página dele nesse aparelho e que, antes da rodada 4, ia com o
  endereço para a medição; ver J9). A ficha e os treinos levam ainda outros códigos internos: os da ficha de treino, da
  dieta e de cada treino e, nos treinos, o código que o aparelho do aluno criou para ele. O pedido do questionário leva
  também um código aleatório próprio, criado no aparelho do personal, e as respostas voltam com esse mesmo código.
- **Por que o servidor não lê (LIDO, com referência técnica para conferir):** o navegador não envia ao servidor a parte
  do endereço depois do "#" (é a regra da web para o "fragmento", RFC 3986, seção 3.5). O app lê o conteúdo no
  próprio celular. A medição apaga o "#" e o que vem depois antes de enviar qualquer endereço ao PostHog. O conteúdo vai
  compactado e codificado para caber no link, **sem senha e sem cifra**. A mensagem fica nos dois celulares e nos
  backups do WhatsApp, fora do controle do app.
- **Recado do personal: No app desde a rodada 4** (decidido em 04/12 pelo dono, por delegação): revise o texto que está
  no ar.
  - **Como funciona (LIDO):** no aparelho do personal, o diálogo de envio da ficha tem "Escrever um recado (opcional)".
    O recado fica guardado no registro do aluno nesse aparelho e vai dentro do link em todo envio da ficha, até o
    personal tirar. Não entra no texto da mensagem do WhatsApp, só no link. No celular do aluno, o recado de cada link
    substitui o anterior, e um link sem recado tira o recado de lá. O recado nunca vai para a medição de uso. O campo
    não tem aviso sobre dado de saúde.
  - **Texto no app** ({primeiro} = primeiro nome do aluno; {primeiro do personal} = primeiro nome do personal; {dd/mm}
    = data do recado; {N} = caracteres digitados):
    > (personal, campo) Recado para {primeiro} · "{N} de 280 caracteres" · botões "Salvar recado" e "Cancelar"
    >
    > (personal, depois de salvar) Recado salvo. Ele vai junto no link para {primeiro}.
    >
    > (personal, recado guardado) Seu recado de {dd/mm} vai junto no link: {recado} · botões "Editar recado" e "Tirar recado"
    >
    > (personal, depois de tirar) Recado tirado. O próximo envio vai sem recado.
    >
    > (personal, aviso do link; exemplo sem dado de saúde) O link leva a ficha e a dieta de {primeiro} e o seu recado. Quem tiver o link consegue ler: mande só para {primeiro}.
    >
    > (aluno, ao abrir o link, abaixo do botão de salvar, e na tela inicial do app, chamada Hoje) Recado de {primeiro do personal} ({dd/mm}): {recado}
    >
    > (aluno, sem o nome do personal) Recado do seu personal ({dd/mm}): {recado}
- **Mensagem pronta sobre dor: No app desde a rodada 4** (entrou no escopo da própria rodada 4; é o A5 do pacote
  profissional): revise o texto que está no ar.
  - **Como funciona (LIDO):** quando chega ao personal um treino em que o aluno marcou "Senti dor" (a marca já vai no
    link dos treinos, tabela acima), a lista de alunos do personal mostra, por 14 dias (ou até chegar um treino mais novo
    com o mesmo exercício sem dor), "Dor marcada: {exercício} ({dd/mm})" no cartão do aluno (só "Sem ficha ativa" vem
    antes) e põe o aluno na fila do aviso "{nome} precisa de uma mensagem". O aviso mostra até 3 nomes, cada um com o
    botão "Chamar {nome}", em ordem de urgência (que também conta sem ficha, ficha vencida ou vencendo e sem notícias;
    sem ficha pesa mais que a dor); os outros entram em "e mais N", sem o botão, e aí o aluno com dor fica só com a
    linha do cartão. O botão abre o WhatsApp do personal com a mensagem abaixo, para o telefone do aluno quando ele
    está no cadastro; o personal pode editar ou não mandar. A mensagem sai do celular do personal pelo WhatsApp, fora
    do app. A linha da dor e o botão "Chamar" ficam fora da captura automática de toques, e o toque em "Chamar" por dor
    não gera nenhum evento da medição: nem o evento de contato (`student_contacted`, cujo motivo revelaria a dor), nem
    clique automático (conferido por teste automático; detalhe no J9).
  - **Texto no app** ({nome} = primeiro nome do aluno, ou o nome inteiro se outro aluno mostrado no mesmo aviso tem o
    mesmo primeiro nome; {primeiro} = primeiro nome do aluno; {exercício} = nome do exercício; {dd/mm} = data do treino):
    > (personal, cartão do aluno e aviso) Dor marcada: {exercício} ({dd/mm}) · (só no aviso) botão "Chamar {nome}"
    >
    > (mensagem pronta no WhatsApp) Oi, {primeiro}! Vi que você marcou dor no exercício {exercício} no treino de {dd/mm}. Como está? Me conta que a gente ajusta.
- **Texto da mensagem dos treinos, aluno → personal (LIDO; já estava no app antes da rodada 4):** além do link, a
  mensagem tem um texto visível, que fica na conversa do WhatsApp, fora do link (o aluno vê o texto no diálogo de envio
  e pode mandar pelo WhatsApp, direto ao telefone do personal quando o app o tem, ou copiar). Quando algum treino tem
  "Senti dor", o texto leva uma linha "Dor marcada: {exercício} ({dd/mm})" por exercício, seja qual for o número de
  treinos. Com até 3 treinos, leva também, de cada treino, os exercícios com as cargas e repetições, os recordes, o
  sentimento ("Como foi: …") e a anotação do treino ("Anotação: {texto livre}", até 1.000 caracteres); com 4 ou mais, só
  a letra do treino (ou "Treino livre") e a data. Peso e medidas vão só no link.
- **Relatório de evolução (LIDO; já estava no app antes da rodada 4):** o personal (aba "Relatório" na página do aluno)
  e o aluno ou quem usa sozinho (Evolução → "Resumo do período") montam um relatório de 30, 60 ou 90 dias que sai do
  aparelho por "Enviar pelo WhatsApp" (no personal, "Enviar para {primeiro} pelo WhatsApp", direto ao telefone do aluno
  quando ele está no cadastro; no aluno, a pessoa escolhe o contato), por "Copiar texto" ou por "Imprimir / PDF". O
  texto leva o nome do aluno (só no do personal), a frequência e o tempo treinado, os exercícios que melhoraram (com as
  cargas), os recordes e, no bloco "*Medidas*", peso, gordura corporal e circunferências do período (de, para e a
  diferença); no do personal, também um recado opcional (texto livre, até 400 caracteres) e a assinatura com o CREF. O
  PDF leva o mesmo, com o nome da pessoa nos dois casos, e, quando há fotos, duas fotos de evolução (a caixa "Incluir as
  fotos de antes e depois" vem marcada; a pessoa pode desmarcar). A política não cita o relatório.
- **Pergunta 1:** o texto de hoje basta para o beta?
- **Pergunta 2:** link sem cifra com dado de saúde é aceitável no beta? Antes do uso comercial, é preciso cifra? Cifrar
  o link não cobre o texto visível das mensagens (a dor e, com até 3 treinos, as anotações e as cargas na mensagem dos
  treinos; a mensagem sobre dor; o texto do relatório), que fica na conversa do WhatsApp.
- **Pergunta 3:** aprova os textos do recado? Ele é texto livre e pode conter dado de saúde: precisa de algum aviso ao
  personal no campo (por exemplo, "Não escreva dados de saúde no recado")? A política precisa citar o recado?
- **Pergunta 4:** aprova a mensagem pronta sobre dor (aprova · muda para … · tira)? Ela põe dado de saúde (o exercício
  com dor e a data) numa mensagem de WhatsApp que o personal manda ao próprio aluno. A política precisa citar?
- **Pergunta 5:** aprova levar no link dos treinos qual exercício da ficha foi trocado (aprova · muda para … · tira)?
- **Pergunta 6:** a política precisa citar o texto da mensagem dos treinos (a dor e as anotações fora do link) e o
  relatório de evolução (peso, medidas e, no PDF, fotos, enviados pelo WhatsApp ou num arquivo)?
- **Sua resposta:**

## J6 · Consentimento no perfil (sem a versão do texto)

- **Onde e textos de hoje (LIDO):**
  - Cadastro do aluno pelo personal (caixa de marcar): "O aluno autorizou registrar estes dados de saúde"
  - Aluno que abre o link da ficha (frase logo acima do botão; o toque no botão registra a autorização; {personal} = o
    nome do personal como veio no link, inteiro, não só o primeiro): "Ao salvar, você autoriza guardar neste celular
    seus dados de treino e saúde enviados por {personal}." (variantes: "Ao atualizar, …" e "Ao atualizar ou criar o
    perfil, você autoriza guardar neste celular os dados de treino e saúde deste link, enviados por {personal}.")
  - Quem usa sozinho, na primeira vez que salva os dados do corpo na Dieta (sexo, ano de nascimento, altura e peso,
    para o app calcular as metas), na caixa de marcar: "Autorizo guardar meus dados de saúde neste celular". Na Evolução
    (peso e medidas) não há caixa para quem usa sozinho: sem a autorização, o app mostra "Para registrar peso e medidas,
    autorize o uso de dados de saúde em Conta." e a pessoa marca a caixa da Conta (abaixo).
  - Conta, perfil (caixa de marcar): "Autorizo guardar meus dados de saúde (peso, medidas, fotos e dieta) para
    acompanhar meu treino. Fica neste celular; só vai para o personal o que você enviar."
- **Como a política descreve:**
  > Dados de saúde são tratados com consentimento específico, exclusivamente para montar e acompanhar o treino e a dieta. O app guarda a data da autorização e por qual caminho ela foi dada: […] No uso sem cadastro, a autorização nunca é registrada sozinha: ela depende sempre de uma dessas ações. Você pode revogar o consentimento a qualquer momento apagando os dados deste aparelho. O que você já enviou fica com quem recebeu.
- **Fato (LIDO):** o perfil grava a data e quem marcou, **mas não qual versão do texto** foi aceita. Só o questionário
  grava a versão ("c1"). **Proposta desta rodada** (não está no app; conferido no código em 04/12): gravar também a
  versão do texto do perfil, campo opcional.
- **Fato (LIDO): a política não bate com o código para quem usa sozinho.** Ela diz: "Na primeira vez que salva peso ou
  medidas, a pessoa marca “Autorizo guardar meus dados de saúde neste celular”." No código, essa caixa só aparece nos
  dados do corpo da Dieta. Para peso e medidas na Evolução, a autorização vem da caixa da Conta, que tem outro texto.
- **Pergunta 1:** o toque em "Salvar" do aluno do link vale como consentimento específico e destacado (art. 11, I)?
- **Pergunta 2:** a caixa do personal ("o aluno autorizou") basta como registro do consentimento do aluno?
- **Pergunta 3:** gravar a versão do texto é necessário? Aprova a proposta?
- **Pergunta 4:** para quem usa sozinho, a política deve descrever os dois caminhos que o app tem (caixa nos dados do
  corpo da Dieta e caixa da Conta, com textos diferentes), ou o app deve passar a mostrar a caixa também na Evolução?
- **Sua resposta:**

## J7 · Consentimento do questionário (texto versão "c1") e menor de idade

- **Onde:** fim do questionário que o aluno responde pelo link, antes de enviar. A versão "c1" é gravada com a data.
- **Texto de hoje ({personal} = primeiro nome do personal; {nome do personal} = o nome inteiro, como veio no link, usado
  nas duas caixas de marcar; {assinatura} = nome e CREF do personal):**
  > **Autorização para usar seus dados de saúde**
  >
  > Este questionário tem dados de saúde (doenças, remédios, dores, gestação). Pela LGPD, eles só podem ser usados com a sua autorização.
  > - **Quem recebe:** {assinatura}. As respostas não passam pelo servidor do Shape Real.
  > - **Para quê:** só para montar e acompanhar o seu treino e ver se é preciso falar com um médico antes de começar.
  > - **Como:** as respostas vão dentro do link que você manda pelo WhatsApp e ficam guardadas no celular de {personal} e nas cópias de segurança que {personal} fizer. Quem tiver o link consegue ler as respostas: não encaminhe essa mensagem para outras pessoas.
  > - **Seus direitos:** pedir para ver, corrigir ou apagar suas respostas e retirar esta autorização quando quiser, falando com {personal}.
  >
  > ☐ **Autorizo {nome do personal} a guardar e usar minhas respostas de saúde para montar e acompanhar meu treino.**
  >
  > *Sem autorização, você pode enviar só o resto (objetivo, rotina e treino). As perguntas de saúde ficam para {personal} fazer pessoalmente.*
- **Menor de 18 anos (texto de hoje):**
  > Como você tem menos de 18 anos, seu responsável precisa autorizar também.
  >
  > ☐ **Sou responsável por {aluno} ({responsável}) e autorizo {nome do personal} a guardar e usar estas respostas de saúde para montar e acompanhar o treino.**
- **Preenchido junto, no celular do personal (texto de hoje):** "{Aluno} autorizou guardar as respostas de saúde para
  montar e acompanhar o treino." e "Sem a autorização, as perguntas de saúde ficam de fora."
- **Fatos (LIDO):** o responsável marca a caixa no celular do menor; o app não pede documento. Abaixo de 12 anos, o
  app pede que o responsável preencha.
- **Pergunta 1:** aprova o texto da autorização?
- **Pergunta 2:** a caixa do responsável, marcada no celular do menor, atende ao art. 14? O que mudar?
- **Sua resposta:**

## J8 · Base legal dos dados de saúde

- **Hoje:** consentimento (art. 11, I). Registramos internamente que o art. 11, II, "f" (tutela da saúde) também
  poderia ser discutido, e ficamos com o consentimento. HIPÓTESE jurídica nossa.
- **Pergunta:** confirma o consentimento como base? O personal de educação física se encaixa como "profissional de
  saúde" para o art. 11, II, "f"?
- **Sua resposta:**

## J9 · Medição de uso: o que vai e o que não vai

- **Onde:** /privacidade (três trechos), Conta (painel "Versão beta" e "Ambiente de teste") e rodapé do questionário.
- **Textos de hoje:**
  > A medição de uso é a exceção: quais telas e recursos são usados e os erros técnicos que acontecem vão para o PostHog (veja Medição de uso e erros), para corrigir falhas e melhorar o produto. Esses registros não levam dados de saúde, nomes de alunos, telefones nem o texto que você digita.
  >
  > Usamos o PostHog (operador com servidores nos Estados Unidos) para contar o uso das telas e registrar erros. A gravação de tela fica desligada, o texto dos elementos clicados não é coletado e, sem conta, os registros não levam seu nome, e-mail ou telefone; usam um código aleatório deste navegador, que muda quando você apaga os dados do app. No modo de teste sem cadastro, alunos, fichas, treinos, medidas e dietas ficam guardados apenas no seu aparelho.
  >
  > (Conta) Para melhorar o app, registramos quais telas e recursos são usados e os erros que acontecem, com um código aleatório deste navegador. Nomes, medidas e o que você digita não são enviados.
  >
  > (rodapé do questionário) Contamos o uso desta página, sem nenhuma resposta. Saiba mais
  >
  > (política, questionário) Nada das respostas vai para a nossa medição de uso: na página do questionário contamos só quantas pessoas abrem e terminam, sem nenhuma resposta e sem guardar o endereço IP.
- **O que vai (LIDO, salvo onde marcado):**
  - telas abertas e toques, sem o texto e sem os atributos dos elementos tocados;
  - eventos de uso com propriedades de uma lista fechada (categorias e contagens), conferida por teste automático;
  - erros técnicos, do navegador e das rotas do servidor (J11);
  - o endereço da página, só com o caminho da tela e os parâmetros de campanha (`utm_source`, `utm_medium`,
    `utm_campaign`, `utm_content` e `utm_term`). Sai o resto da busca (o que vem depois do "?") e sai o "#". Nos
    endereços antigos que levam um código no próprio caminho (/alunos/{código}, /alunos/{código}/ficha/{código},
    /treinos/{código}, /convite/{código}), o código é trocado por ":id", ":pid" ou ":codigo". A mesma limpeza vale para
    a página anterior (de um site de fora, vão a origem, o caminho e os `utm_*`), para a primeira página da visita e
    para os erros das rotas do servidor, que o servidor do app manda direto ao PostHog (LIDO; conferido por teste
    automático);
  - de onde a pessoa veio: se chegou de um buscador, o nome dele, sem o termo buscado (conferido por teste automático);
    se chegou por um link de anúncio, o identificador do clique (fbclid, gclid, msclkid e outros) vai trocado por
    "<masked>" (LIDO na configuração; quem faz a troca é a biblioteca do PostHog; o teste automático confere que a opção
    está ligada); e, se o endereço trouxer, `gad_source` e `mc_cid` (códigos de campanha do Google Ads e do Mailchimp),
    como vieram (LIDO na biblioteca do PostHog, que os lê do endereço por padrão e os manda em chaves próprias, sem
    máscara);
  - no cabeçalho Referer, que o navegador manda em cada pedido para dizer de que página ele saiu (inclusive nos envios
    para a medição), só a origem do site, sem caminho e sem busca, em todas as páginas da versão nova (LIDO; conferido
    por teste automático; uma cópia de antes da rodada 4 guardada no aparelho segue a regra antiga, bloco "Limpeza da
    medição");
  - dados técnicos que o PostHog manda por padrão, como tipo de aparelho, sistema e navegador (HIPÓTESE pelo
    comportamento do SDK);
  - um código aleatório guardado no navegador (chaves "ph_…" no armazenamento local; sem cookie), que muda ao apagar os
    dados do app. Sem conta, o PostHog não cria perfil de pessoa.
- **O que nunca vai (LIDO):** dado de saúde ou derivado dele (a marca de dor incluída: o toque em "Chamar" por dor não
  gera evento nenhum, J5, e os toques não levam mais a posição dos elementos na página, bloco "Posição dos toques",
  abaixo), nome,
  telefone, e-mail, carga, texto digitado (o recado do personal incluído) e o conteúdo dos links. Gravação de tela,
  mapa de calor e "clique morto" estão desligados. Desde a rodada 4 (no servidor, desde a publicação; no navegador, desde que cada aparelho carrega a
  versão nova: bloco "Limpeza da medição", abaixo), também não vão ao PostHog, do navegador nem do servidor:
  - a busca do endereço (fora os `utm_*`; o `gad_source` e o `mc_cid` vão à parte, acima) e os códigos dos caminhos
    antigos. Com isso saem os códigos aleatórios criados no aparelho que algumas telas levam no endereço (do aluno e da
    ficha, ex.: /alunos/ver?id=…, /alunos/ver/ficha?id=…&pid=…, /treinos/ver?id=…, /sessao?p=…) e o nome do personal que
    o endereço leva depois de aceitar um convite (/hoje?personal=…) (conferido por teste automático). O código do link
    de teste já saía antes;
  - o termo que a pessoa buscou, quando ela chega de um buscador que o informa (conferido por teste automático);
  - os identificadores de clique de anúncio como vieram no endereço (vão trocados por "<masked>", acima) e o
    identificador de clique do Facebook que o PostHog guarda (`$fbc`) (LIDO na configuração; quem faz isso é a
    biblioteca do PostHog);
  - o pedido de "feature flags" (configuração que o PostHog busca ao abrir o app) e o de configuração remota: o app
    não usa esses recursos e não faz mais esses pedidos. O de feature flags não passava pela limpeza e levava o
    endereço cru da primeira visita do navegador, com os códigos (o teste automático confere que a opção está ligada).
- **Posição dos toques: corrigido na rodada 4 (LIDO; conferido por teste automático):** o toque vai para a medição
  só com o tipo de cada elemento (botão, bloco, texto), do elemento tocado até o topo da página, sem texto e sem
  atributos. Até a rodada 4 ia também a posição de cada um (contada pelos elementos que vêm antes dele no mesmo bloco),
  e em três lugares uma linha que só aparece com dor mudava essa posição. Tirar só essa linha da captura não
  resolvia, porque isso não alcança os elementos ao lado dela. (1) Desde a rodada 3, no Histórico (o do aluno e a aba
  Histórico da página do aluno, no aparelho do personal): um toque na linha "Dor marcada em 1 exercício" ("Dor marcada
  em {N} exercícios"), dentro do botão de cada treino (ou, no Histórico do aluno, na linha do envio logo abaixo dela),
  tinha uma posição que só existia quando o treino teve dor. (2) Desde a rodada 3, na página do aluno, no aparelho do
  personal (aba Resumo, painel "Último treino"): a posição do botão "Ver todos os treinos" mudava com a linha "Dor
  marcada: {exercícios}", e uma das posições só existia quando o último treino teve dor. (3) Na tela em que o
  personal registra os treinos recebidos, a linha nova da rodada 4 "Dor marcada também em treinos anteriores: …"
  empurrava uma posição o botão "Ver mais {N} anteriores" e o bloco do "Registrar no painel", o toque principal da
  tela. Agora a posição sai de todo toque, em todas as telas (vai "0", o valor que a própria biblioteca do PostHog
  escreve quando não sabe a posição), e o botão de cada treino do Histórico fica inteiro fora da captura automática,
  com ou sem dor. O ponto (3) nunca foi ao ar com a posição: a correção entra junto com a linha nova. Os pontos (1) e
  (2) estavam no ar desde a rodada 3 e podem ter gravado essas posições no PostHog: entram na Pergunta 4. Vale o
  mesmo aviso do bloco "Limpeza da medição", abaixo: no navegador, a correção vale quando cada aparelho carrega a
  versão nova. É o mesmo ponto descrito na parte A do pacote profissional.
- **Limpeza da medição: No app desde a rodada 4** (decidido em 04/12 pelo dono, por delegação): tira dado, não
  acrescenta (os textos da medição acima não mudaram). Antes, a limpeza tirava só o "#" e o código do link de teste, e
  o cabeçalho Referer dos pedidos ao próprio site levava o endereço inteiro. Por isso, o que foi enviado ao PostHog
  antes da rodada 4 podia levar: no endereço, os códigos do aluno e da ficha (também nos erros das rotas do servidor,
  nos endereços antigos) e, depois de aceitar um convite, o nome do personal (no beta, que funciona sem conta e guarda
  os dados só no aparelho: só quando personal e aluno usam o mesmo aparelho); no pedido de feature flags, o endereço
  cru da primeira visita do navegador; o termo buscado e os identificadores de clique de anúncio, sem máscara; e, no
  cabeçalho Referer dos envios para a medição, o endereço inteiro, com a busca. O "#" e o conteúdo dos links não iam:
  as telas que abrem um link tiram o "#" da barra assim que leem o conteúdo, antes de a medição começar, e a limpeza já
  tirava o "#" (LIDO). **A limpeza do navegador não tem um corte nítido (LIDO):** ela só vale em cada aparelho quando
  ele carrega a versão da rodada 4 pela rede, e o app não força a recarga. Até lá, podem sair mais alguns registros no
  formato antigo, com o que está listado acima, sem data certa para acabar em todos os aparelhos: (1) para abrir sem
  sinal, o app guarda uma cópia de cada tela e a usa quando a rede falta ou demora mais de 400 ms; a cópia de antes da
  rodada 4 roda o código antigo e só é trocada quando a resposta da rede chega; (2) uma aba aberta antes da publicação
  segue com o código antigo até ser recarregada. Os erros das rotas do servidor não dependem do aparelho: a limpeza
  deles vale desde a publicação. Ver a Pergunta 4.
- **Aluno que abre o questionário pelo link (LIDO):** o código fica só na memória da página (some ao fechar) e o IP é
  enviado vazio. No projeto do PostHog, "Discard client IP data" está ligado desde 21/11 (registrado; o dono deve
  reconferir no painel).
- **Dados novos: No app desde a rodada 4** (decidido em 04/12 pelo dono, por delegação): revise o que passou a ir para
  a medição (os textos da medição acima não mudaram). **Como funciona (LIDO):** são exatamente estas chaves, e as listas
  fechadas que as contêm são conferidas por teste automático.
  - Em todos os eventos e erros do navegador (os erros das rotas do servidor não levam estas chaves):
    - `app_build`: a versão do app (o código curto de 7 caracteres, o mesmo do rodapé da Conta), ou "local" fora de
      uma publicação;
    - `acompanhado`: `true` (aluno com personal, pelo link ou pelo vínculo) ou `false` (quem treina
      sozinho). Sem nome nem identificador do personal. A chave não existe para o personal, para quem ainda não
      escolheu perfil e no modo "Ver como aluno" (o personal vendo o app como o aluno vê).
  - Evento novo `storage_band`, no máximo 1 vez por dia por aparelho, ao abrir a Conta ou a lista de alunos (fora da
    demonstração): só `faixa`, a parte usada do espaço do app no aparelho: "<50", "50-70", "70-90" ou ">90" (%). A
    porcentagem exata aparece só na tela e nunca vai para a medição: na Conta ("Espaço do app neste aparelho: {N}%") e,
    a partir de 70%, no aviso da lista de alunos e da tela que registra os treinos recebidos, as duas no aparelho do
    personal ("Espaço do app neste aparelho: {N}%. Faça uma cópia de segurança. Perto de 100%, o app para de registrar
    treinos recebidos."; a partir de 90%, "O espaço do app neste aparelho está quase cheio ({N}%). Faça uma cópia de
    segurança agora: quando encher, o app para de registrar treinos recebidos e alunos novos.").
  - Evento novo `treinos_send_confirmed`, quando a pessoa toca "Já enviei" ou "Dispensar" no lembrete da tela inicial do
    app (Hoje) "Você copiou {N} treinos. Já colou na conversa?" (só depois de gravar; nunca no modo "Ver como aluno"):
    `resposta` ("ja_enviei" ou "dispensar"), `where` (sempre "hoje") e `n` (quantos treinos o lembrete tinha). O botão
    "Enviar de novo" do mesmo lembrete não entra neste evento.
  - Duas chaves novas em eventos que já existiam, só a faixa de dias, nunca a data: `dias_pendente` no envio dos treinos
    (do treino mais antigo do envio até o toque) e `dias_desde_treino` quando o personal registra os treinos recebidos
    (do treino mais recente do link até a abertura). Valores: "0", "1", "2-3", "4-7" ou ">7". Sem data legível, a chave
    não vai.
  - O botão "Chamar" da fila de alunos (J5) fica fora da captura automática de toques, em todos os motivos. Pela dor
    (motivo novo na rodada 4), o toque não gera nenhum evento: nem o evento de contato (`student_contacted`; o motivo
    revelaria a dor), nem clique automático. Pelos outros motivos (sem notícias, ficha vencendo, questionário
    pendente), gera só o evento de contato, com o motivo. Antes da rodada 4, quando o "Chamar" ainda não tinha o motivo
    dor, o toque gerava também um clique automático (sem texto, sem atributos, sem nome e sem motivo). (Conferido por
    teste automático.)
- **Pergunta 1:** o código aleatório é dado pessoal (pseudônimo)? Os textos de hoje descrevem bem a medição?
- **Pergunta 2:** os dados novos da rodada 4 precisam ser citados na política?
- **Pergunta 3:** aprova os dados novos da rodada 4 (`app_build`, `acompanhado`, os eventos `storage_band` e
  `treinos_send_confirmed`, `dias_pendente`, `dias_desde_treino`)? Para cada um: aprova · muda para … · tira.
- **Pergunta 4:** o que foi enviado ao PostHog antes da rodada 4, e o que ainda sair de um aparelho que não carregou
  a versão nova (sem data certa para acabar), pode ter o que a limpeza agora tira (bloco "Limpeza da medição",
  acima): os códigos aleatórios do aluno e da ficha no endereço; depois de aceitar um convite, o nome do personal; o
  endereço cru da primeira visita, no pedido de feature flags; se alguém chegou por anúncio ou buscador, o
  identificador do clique e o termo buscado; o endereço inteiro no cabeçalho Referer dos envios; e, desde a rodada 3,
  a posição de toques no Histórico e no painel "Último treino" da página do aluno, que podia indicar dor (bloco
  "Posição dos toques"). Se o PostHog guarda o
  pedido de feature flags e o cabeçalho Referer, não sabemos (HIPÓTESE: o dono confere com o PostHog). O motivo dor do
  "Chamar" é novo na rodada 4 e entra no ar sem gerar evento. Esses registros precisam ser apagados no PostHog, ou basta
  a limpeza daqui para frente?
- **Sua resposta:**

## J10 · Medição: base legal, aviso e oposição

- **Hoje (LIDO):** a política não diz a base legal da medição. Internamente registramos legítimo interesse (art. 7º,
  IX) para o aluno do link do questionário, como HIPÓTESE. Não há opção para recusar a medição nem aviso na primeira
  abertura; o app não usa cookie, mas guarda o código no armazenamento local do navegador.
- **Pergunta 1:** qual base legal usar para a medição, e ela precisa constar da política?
- **Pergunta 2:** é preciso dar uma forma de recusar (opt-out) ou um aviso na primeira abertura? O armazenamento local
  pede o mesmo cuidado que um cookie?
- **Sua resposta:**

## J11 · Transferência internacional e quem trata dados para o app

- **Fatos:**
  - PostHog: servidores nos EUA (LIDO: os eventos passam pelo domínio do app e seguem para o host americano do
    PostHog; o servidor do app também manda ao PostHog os erros das suas rotas, com o endereço limpo do mesmo jeito que
    no navegador: J9).
  - Hospedagem: Vercel (LIDO). Região: a padrão da Vercel, sem configuração no código; provavelmente EUA (HIPÓTESE,
    conferir no painel). A hospedagem vê o acesso às páginas (o endereço pedido, sem o "#" e com a busca, se houver;
    IP; navegador). Desde a rodada 4, o cabeçalho Referer dos pedidos leva só a origem do site, em cada aparelho
    desde que ele carrega a versão nova (LIDO; J9).
  - Feedback: vai pelo WhatsApp (ver J16).
  - IA: desligada para o público (ver J17).
- **Texto de hoje:** a política só nomeia o PostHog ("operador com servidores nos Estados Unidos"); não cita a Vercel.
- **Pergunta 1:** que mecanismo do art. 33 vale para o PostHog e a Vercel (por exemplo, cláusulas-padrão da ANPD,
  Resolução CD/ANPD nº 19/2024, a conferir)? O dono precisa aceitar algum contrato de tratamento de dados com eles?
- **Pergunta 2:** a política precisa nomear a Vercel e o país?
- **Sua resposta:**

## J12 · Prazo de retenção

- **Textos de hoje:**
  > (aparelho) Não existe um prazo fixo de guarda: depende de você e do navegador.
  >
  > (nuvem, quando existir) Retenção: os dados ficam enquanto a conta existir. Ao excluir a conta, eles são apagados em até 30 dias, salvo obrigação legal.
- **Fatos:** o prazo de guarda no PostHog depende do plano e do projeto e não está na política (HIPÓTESE: o dono
  confere no painel). O que foi mandado pelo WhatsApp e as cópias de segurança ficam com quem recebeu.
- **Pergunta:** o que escrever sobre retenção no beta, inclusive para a medição?
- **Preencher:** prazo de guarda dos eventos no PostHog [PREENCHER].
- **Sua resposta:**

## J13 · Termos de uso

- **Onde:** /termos ("Atualizado em 27/11/2026").
- **Texto de hoje (inteiro):**
  > Ao usar o Shape Real você concorda com estes termos. Revise este texto com seu assessor jurídico antes da publicação comercial.
  >
  > **Natureza do serviço.** O Shape Real é uma ferramenta de organização de treino e alimentação. As sugestões geradas, inclusive por inteligência artificial, são informativas e não substituem avaliação médica, de profissional de educação física (CREF) ou de nutricionista (CRN).
  >
  > **Beta sem cadastro.** No beta, os dados ficam no aparelho de quem usa, sem conta na nuvem. Se o navegador apagar os dados do site, ou se o aparelho for perdido sem uma cópia de segurança, não há como recuperar. Faça a cópia de segurança de vez em quando. Os detalhes estão na Política de privacidade.
  >
  > **Responsabilidade.** Interrompa o exercício em caso de dor e procure um profissional. Personais são responsáveis pelas prescrições que enviam aos seus alunos.
  >
  > **Planos e pagamento.** No beta não há cobrança. Depois do beta, os planos pagos serão cobrados de forma recorrente e poderão ser cancelados a qualquer momento, valendo até o fim do período pago.
  >
  > **Uso aceitável.** É proibido usar o serviço para fins ilícitos, compartilhar dados de terceiros sem autorização ou tentar acessar dados de outros usuários.
- **Pergunta 1:** os Termos bastam para um beta grátis, sem garantia de guarda dos dados?
- **Pergunta 2:** o que falta? Por exemplo: quem oferece o serviço, idade mínima para usar sozinho, limitação de
  responsabilidade, como os Termos mudam, lei aplicável e foro.
- **Preencher:** cidade e estado do foro [PREENCHER]; idade mínima [PREENCHER].
- **Sua resposta:**

## J14 · "Apagar dados deste aparelho" e "Apagar tudo e recomeçar"

- **Onde:** Conta → "Seus dados" → botão "Apagar dados deste aparelho"; no ambiente de teste, "Apagar tudo e
  recomeçar".
- **Texto de hoje (diálogo "Apagar dados deste aparelho?", como o aluno e quem usa sozinho veem):**
  > Fichas, treinos, medidas, fotos e dieta serão apagados definitivamente. Se quiser guardar, faça a cópia de segurança antes. Digite APAGAR para confirmar.
  >
  > [botão] Apagar definitivamente
- **Texto de hoje (diálogo "Apagar tudo e recomeçar?", só no teste):**
  > Alunos, fichas, treinos, medidas, fotos e dietas deste aparelho são apagados, e o ambiente de teste volta ao início com os três alunos de exemplo.
- **Frase nova: No app desde a rodada 4** (decidido em 04/12 pelo dono, por delegação): revise o texto que está no ar.
  - **Texto no app:** no aparelho do personal, o diálogo "Apagar dados deste aparelho?" tem, antes de "Digite APAGAR
    para confirmar", a frase:
    > O que você já mandou pelo WhatsApp fica com quem recebeu.
  - **Como funciona (LIDO):** a frase aparece só para o personal; para o aluno e para quem usa sozinho, o diálogo é o
    texto acima, sem ela. Antes da rodada 4, ninguém via essa frase.
- **Fatos (LIDO):** no aparelho do personal, "Apagar dados deste aparelho" apaga também todos os alunos, mas o texto
  não diz "alunos". O código da medição muda junto. Cópias de segurança e o que foi mandado pelo WhatsApp continuam.
- **Pergunta 1:** o texto atende ao pedido de eliminação no beta? Deve citar os alunos no aparelho do personal?
- **Pergunta 2:** aprova a frase nova? Ela deve aparecer também para o aluno, que manda treinos e respostas ao personal
  pelo WhatsApp?
- **Sua resposta:**

## J15 · "Remover aluno" e "apagar as respostas do questionário"

- **Onde:** aparelho do personal, página do aluno → menu → "Remover aluno"; e "Apagar respostas" no Resumo do
  questionário (ou desmarcar a autorização em "Editar dados").
- **Texto de hoje (diálogo "Remover {primeiro}?"; {primeiro} = primeiro nome do aluno):**
  > A ficha, a dieta, os treinos registrados, as medidas e as fotos deste aluno são apagados deste aparelho. O que você já mandou para o celular de {primeiro} continua lá. Não dá para desfazer. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
  >
  > [botão] Remover aluno
- **"deste aparelho" e a frase "O que você já mandou para o celular de {primeiro} continua lá.": No app desde a rodada
  4** (decidido em 04/12 pelo dono, por delegação): revise o texto que está no ar. Antes da rodada 4, o diálogo dizia
  só "são apagados", sem essa frase.
- **Texto de hoje (diálogo "Apagar as respostas do questionário de {primeiro}?", aberto pelo botão "Apagar respostas"
  do Resumo do questionário ou por "Apagar respostas do questionário" no menu da página do aluno; não mudou na rodada
  4):**
  > Saem deste aparelho as respostas, as liberações registradas e o pedido pendente. Não dá para desfazer. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
  >
  > ☐ Apagar também as limitações e medidas copiadas para o cadastro
  >
  > [botão] Apagar respostas
- **Texto de hoje (desmarcar a autorização de saúde):**
  > As respostas de saúde do questionário e as liberações registradas serão apagadas. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
- **Pergunta 1:** aprova os textos de hoje, inclusive o que entrou na rodada 4?
- **Pergunta 2:** quando o aluno pede ao personal para apagar, isso basta para o direito de eliminação, já que o app
  não alcança as cópias que o aluno ou o personal mandaram?
- **Sua resposta:**

## J16 · Feedback pelo WhatsApp

- **Fato (LIDO):** "Dar feedback" abre o WhatsApp com a mensagem pronta. O número que recebe é opcional: o app só usa
  um número se ele for configurado na publicação (HIPÓTESE: o dono confirma se está configurado; item 6 da lista no
  fim). Com número, o WhatsApp abre direto na conversa com ele. Sem número, a pessoa escolhe o contato, e é esse o caso
  que o rodapé abaixo descreve. Quem manda revela o próprio número a quem recebe e escreve texto livre. A medição
  registra só o tema escolhido e o tamanho do texto, nunca o texto.
- **Texto de hoje (rodapé do diálogo):** "Abre o WhatsApp com a mensagem pronta — é só escolher quem te mandou o link."
- **Pergunta:** a política precisa citar esse canal e o que acontece com as mensagens?
- **Sua resposta:**

## J17 · Inteligência artificial (desligada para o público)

- **Texto de hoje (política):**
  > A IA só é usada quando está ligada para você (no beta, apenas no teste por convite). Sem ela, fichas e análises de dieta são calculadas no próprio celular e nada é enviado. Com ela, para gerar fichas e analisar dietas, enviamos ao provedor de IA apenas as informações necessárias (objetivo, nível, limitações informadas, metas, peso e texto da refeição). Não enviamos nome, e-mail ou fotos.
- **Pergunta:** o parágrafo pode ficar enquanto a IA está desligada? Quando ligar, é preciso nomear o provedor e o país
  e pedir um consentimento à parte (limitações e peso são dados de saúde)?
- **Sua resposta:**

## J18 · Notas internas visíveis ao público e data de atualização

- **Texto de hoje (na política e nos Termos, visível para qualquer pessoa):**
  > Revise este texto com seu assessor jurídico antes da publicação comercial.
- **Datas de hoje:** política "Atualizado em 28/11/2026"; Termos "Atualizado em 27/11/2026".
- **Pergunta:** depois da sua revisão, a frase sai? A data passa a ser a da versão revisada?
- **Sua resposta:**

## J19 · Portabilidade e plano pago (depois do beta)

- **Fato (LIDO):** no beta, todos podem baixar a planilha (CSV). Fora do beta, a Conta diz "A planilha faz parte do Pro.
  A cópia de segurança é grátis em todos os planos." A política lista "portabilidade (exportação em planilha)".
- **Pergunta:** depois do beta, a planilha pode ser só do plano pago, se a cópia de segurança (arquivo completo) continua
  grátis? Como a política deve descrever a portabilidade?
- **Sua resposta:**

## Quem revisou

- Nome:
- OAB (número e seccional):
- Data:
- Itens revisados:

---

## O que o dono precisa preencher (antes ou junto da revisão)

1. **Controlador:** nome completo ou razão social, e CPF ou CNPJ se o advogado pedir. [PREENCHER]
2. **Canal dos titulares:** um e-mail (ou outro canal) para pedidos de acesso, correção e exclusão, e quem responde.
   [PREENCHER]
3. **Encarregado:** nome e contato, ou a dispensa, conforme o J3. [PREENCHER]
4. **PostHog, no painel:** confirmar a região do projeto (EUA), que "Discard client IP data" continua ligado, o prazo de
   guarda dos eventos e se há contrato de tratamento de dados aceito; para a Pergunta 4 do J9, se o PostHog guarda o
   pedido de feature flags e o cabeçalho Referer. [PREENCHER]
5. **Vercel, no painel:** a região onde o app roda e se há contrato de tratamento de dados aceito. [PREENCHER]
6. **Número do WhatsApp de feedback:** se há número configurado na publicação e, se houver, de quem é (pessoa ou
   empresa). Não precisa escrever o número. [PREENCHER]
7. **Idade mínima** para usar o app sem personal. [PREENCHER]
8. **Foro** (cidade e estado) para os Termos. [PREENCHER]
9. **Data de vigência** das versões revisadas da política e dos Termos. [PREENCHER]

## Apêndice · Onde está cada texto no código (arquivo:linha na rodada 4, em 04/12/2026)

Caminhos a partir de src/. (next.config.ts e public/sw.js ficam fora de src/.)
- J1: app/(site)/privacidade/page.tsx:106
- J2: app/(site)/privacidade/page.tsx:24, :61-65, :74-76
- J4: app/(site)/privacidade/page.tsx:19-41; sem cifra: lib/share-link.ts:3-4 (nenhum uso de cifra no código)
- J5: app/(site)/privacidade/page.tsx:47-55; esquemas: lib/domain/transfer.ts:159-194 (treino, com a troca de exercício em :182; no texto da mensagem: :568 e lib/domain/format.ts:89-92), :210-236 (ficha, com o recado em :235) e :238-249 (pacote de treinos), lib/domain/questionario-link.ts:319-332 (pedido; as perguntas do personal em :330 e :421) e :334-342 (respostas; as respostas a essas perguntas em :263); códigos em todo link: lib/domain/transfer.ts:214 e :216 (ficha), :242 e :244 (treinos), :161 e :198 (código do aparelho do aluno, nos treinos) e lib/domain/questionario-link.ts:325-326 (pedido) e :338-339 (respostas), criados por lib/domain/ids.ts:2-4 (personal: lib/app-context.tsx:437; aluno: lib/data/local.ts:436); código próprio do pedido do questionário: lib/domain/questionario-link.ts:322 e :413, e o das respostas: :252, que no link é o código do pedido (components/anamnese/questionario-form.tsx:594; lib/questionario-flow.ts:222); compactação: lib/share-link.ts:3-4 e :49; o "#" fora da medição: lib/url-da-medicao.ts:38-59 (urlDaMedicao), chamado por lib/posthog-init.ts:21-23 (cleanUrl)
- J5, texto da mensagem dos treinos: lib/domain/transfer.ts:560-578 (sessionToText, usado com até 3 treinos; sentimento em :574, anotação em :575), :595-599 (painLines; o texto em :597) e :601-609 (treinosMessage; a dor nos dois formatos em :606-608); anotação até 1.000 caracteres: :186; diálogo e envio: components/send-to-coach.tsx:265 (texto mostrado), :268 (WhatsApp, com o telefone do personal) e :279 (copiar)
- J5, relatório de evolução: components/views/report-view.tsx:82 (texto), :113 e :123 (recado do personal, 400 caracteres), :136-139 (caixa das fotos, marcada por padrão em :53; fotos no PDF em :404-419), :150 e :156 (WhatsApp, com o telefone do aluno quando é o personal), :159 (copiar) e :166 (PDF); texto: lib/domain/report.ts:367-397 (reportToText; "*Medidas*" em :389-390, rótulos em :37-43); onde abre: components/aluno/aluno-pagina.tsx:48 e :321 (personal) e components/views/evolution-view.tsx:73 e :83 (aluno e quem usa sozinho); a política não cita: app/(site)/privacidade/page.tsx (busca por "relat", "resumo" e "PDF")
- J5, recado: lib/domain/recado.ts:11 (280 caracteres) e :27-32 (linha do aluno); campo do personal: components/transfer-share.tsx:206-338; aviso do link: lib/domain/delivery.ts:507-512; validação no link: lib/domain/transfer.ts:275-281; no celular do aluno: lib/link-client.ts:124-127, app/abrir/page.tsx:419-422, app/(painel)/hoje/page.tsx:204 e :506-508
- J5, mensagem sobre dor: "Dor marcada: …" em lib/domain/attention.ts:109-110; mensagem pronta: lib/domain/attention.ts:150-156 (texto em :155); 14 dias: lib/domain/attention-base.ts:38-55; até 3 nomes e "e mais N": lib/domain/attention.ts:16 e :317-320, em ordem de urgência por :274-276; nome inteiro só entre os mostrados: lib/domain/attention.ts:323-326 e app/(painel)/alunos/page.tsx:222-223; tela: app/(painel)/alunos/page.tsx:515-557 (aviso; linha da dor fora da captura em :530; "Chamar" em :534-547, fora da captura em :543 e sem evento pela dor em :538-542) e :665-672 (cartão; fora da captura em :669)
- J6: components/student-form.tsx:433; app/abrir/page.tsx:201-202; components/views/diet-view.tsx:1102 (caixa dos dados do corpo da Dieta); components/views/evolution-view.tsx:302, :314 (a caixa da Evolução só aparece para o personal) e :466-472 (aviso para quem usa sozinho); política de quem usa sozinho: app/(site)/privacidade/page.tsx:82; app/(painel)/conta/page.tsx:322-323; app/(site)/privacidade/page.tsx:69-88; campos gravados: lib/domain/types.ts:176-178
- J7: lib/questionario-flow.ts:430-431, :452-465, :485 (primeiro nome por :309; as caixas usam o nome inteiro: components/anamnese/questionario-form.tsx:1261 e :1270); versão "c1": lib/domain/anamnese-types.ts:12; tela: components/anamnese/questionario-form.tsx:1240-1275
- J8: app/(site)/privacidade/page.tsx:69
- J9: app/(site)/privacidade/page.tsx:27-28, :61-65, :99-102; app/(painel)/conta/page.tsx:416 e :432; rodapé do questionário: lib/questionario-flow.ts:413; configuração: lib/posthog-init.ts:130-176; lista fechada de propriedades: lib/analytics-props.ts:17; limpeza da medição (rodada 4): endereço em lib/url-da-medicao.ts:15 (`utm_*`), :18-31 (códigos dos caminhos) e :38-59 (busca e "#"; endereço de site de fora com a origem, o caminho e os `utm_*` em :51-52), chamada por lib/posthog-init.ts:21-26 (cleanUrl e as chaves de endereço, inclusive `pathname`) e :166-168 (before_send); termo buscado fora: lib/posthog-init.ts:32-36 (semTermoDeBusca) e :169-171; sem o pedido de feature flags: lib/posthog-init.ts:145; ids de clique mascarados: lib/posthog-init.ts:148; `gad_source` e `mc_cid` sem máscara: biblioteca posthog-js 1.453.2 (node_modules/posthog-js/dist/module.js, lista de parâmetros de campanha; `save_campaign_params` ligado por padrão e não mudado em lib/posthog-init.ts:130-176; a limpeza só alcança chaves com url, referrer, href ou pathname, lib/posthog-init.ts:26); erros das rotas do servidor com a mesma limpeza: instrumentation.ts:12-19 (beforeCapture em :17) e lib/url-da-medicao.ts:66-73 (enderecoDoErroDoServidor); Referer só com a origem: next.config.ts:7 (em todas as páginas por :36); testes: lib/url-da-medicao.test.ts:14-90 (endereço), :92-109 (erros do servidor), :111-117 (Referer), :119-125 ("Chamar") e :127-142 (configuração), e lib/analytics.fila.test.ts:560-563 (configuração) e :601-624 (before_send, com o termo buscado); endereços que levam os códigos: lib/rotas.ts:6-7 e lib/entry-points.ts:19 (/sessao); o nome do personal depois do convite: app/convite/[code]/page.tsx:33 e app/onboarding/page.tsx:162; o "#" sai da barra ao ler o link: app/abrir/page.tsx:79, app/receber/page.tsx:80 e app/questionario/page.tsx:60, antes da medição, que começa 3 s depois do fim do carregamento (instrumentation-client.ts:18 e :124-126); sem corte nítido no navegador: cópia guardada das telas usada quando a rede falta ou demora mais de 400 ms em public/sw.js:29 e :180-198 (a resposta da rede troca a cópia em :173-178; os arquivos de código antigos saem do cache primeiro em :113-119; o arquivo não mudou na rodada 4, VERSION "v5" em :14), o SDK entra por import() em instrumentation-client.ts:103, e o app não força recarga
- J9, rodada 4: chaves novas em lib/analytics-props.ts:66-68 e :91-93; contexto de todos os eventos: lib/analytics-props.ts:109; tipos: lib/analytics.ts:240-247; `app_build`: lib/posthog-init.ts:180 e lib/app-context.tsx:587; `acompanhado`: lib/app-context.tsx:83-86 e :577-584; `storage_band`: lib/espaco-client.ts:36-45, faixas em lib/espaco.ts:21; porcentagem na tela: lib/espaco-client.ts:94-103 (avisos e linha da Conta), app/(painel)/conta/page.tsx:502, app/(painel)/alunos/page.tsx:377 e app/receber/page.tsx:878; `treinos_send_confirmed`: app/(painel)/hoje/page.tsx:170; faixas de dias: lib/domain/faixas.ts:6-27, components/send-to-coach.tsx:241, app/receber/page.tsx:709-723; dor sem o evento de contato: lib/domain/attention.ts:94-106 e app/(painel)/alunos/page.tsx:538-542; "Chamar" fora da captura automática em todos os motivos: app/(painel)/alunos/page.tsx:543 (ph-no-capture; teste em lib/url-da-medicao.test.ts:119-125), com a captura automática ligada no resto do app em lib/posthog-init.ts:158; lembrete "Você copiou…": lib/domain/delivery.ts:430 e app/(painel)/hoje/page.tsx:441-468
- J9, posição dos toques (corrigido na rodada 4): lib/posthog-init.ts:91-101 (semPosicaoDosElementos: nth-child e nth-of-type viram "0" na cadeia e saem da lista de elementos) e :164 (no before_send); testes: lib/analytics.fila.test.ts (toque em "Registrar" de /receber com nth-child 5) e lib/url-da-medicao.test.ts; botão de cada treino do Histórico fora da captura: components/views/history-view.tsx:136 (`ph-no-capture`, com ou sem dor). Os três lugares de antes: (1) Histórico: components/views/history-view.tsx:136 (cada treino é um botão), :147-153 (linha "Dor marcada em …" dentro dele) e :155-160 (linha do envio, logo abaixo); usado em app/(painel)/historico/page.tsx:41 e components/aluno/aluno-pagina.tsx:320; (2) painel "Último treino" da página do aluno: components/aluno/aluno-pagina.tsx:614-619 (linha da dor), :620-624 (recordes), :625 (anotação) e :626-628 ("Ver todos os treinos"), sem `ph-no-capture` (o único do arquivo está em :487); (3) /receber: app/receber/page.tsx:839-844 (linha da dor dos treinos fora da lista, com `ph-no-capture` só nela, em :840), :845-856 ("Ver mais"), :857 ("E mais {K} anteriores.") e :859-921 (bloco das ações; "Registrar no painel" em :912), irmãos dentro do bloco de :786, sem `ph-no-capture`; 8 treinos com a lista fechada e 20 aberta: lib/domain/delivery.ts:757, :759 e :765-768 (listaDoReceber); a linha da dor só com dor nos treinos de fora: :781-785 (dorNosEscondidos). Nos três, sem texto e sem atributos (nem as classes) por lib/posthog-init.ts:154-158 (mask_all_text, mask_all_element_attributes; captura automática ligada em :158); a posição (nth-child, nth-of-type) vai pela biblioteca do PostHog (posthog-js 1.453.2, node_modules/posthog-js/dist/module.js: conta os elementos anteriores de cada elemento, do tocado até o body, e só pula o toque quando o `ph-no-capture` está no elemento tocado ou num que o contém)
- J10 e J11: next.config.ts:51-58 (caminho até o PostHog nos EUA); lib/posthog-server.ts; erros das rotas do servidor: instrumentation.ts:12-29; Referer: next.config.ts:7; app/(site)/privacidade/page.tsx:99
- J12: app/(site)/privacidade/page.tsx:31-32 e :117
- J13: app/(site)/termos/page.tsx:9-34
- J14: app/(painel)/conta/page.tsx:532 (botão), :574-575 (diálogo do teste), :596-600 (diálogo; a frase nova em :600), :625
- J15: components/aluno/aluno-pagina.tsx:378-391 (texto em :383); lib/domain/anamnese-perfil.ts:114 e :117; "Apagar
  respostas": components/anamnese/apagar-respostas-dialog.tsx:55-71 (texto em :58), título e caixa em
  lib/domain/anamnese-perfil.ts:383-384, botões em components/anamnese/resumo-aluno.tsx:365-366 e
  components/aluno/aluno-pagina.tsx:331
- J16: components/tester.tsx:89-105 (o número configurado na publicação em :90); link sem número: lib/domain/format.ts:35-38
- J17: app/(site)/privacidade/page.tsx:92-95
- J18: app/(site)/privacidade/page.tsx:13 e :15; app/(site)/termos/page.tsx:9-10
- J19: app/(painel)/conta/page.tsx:191 e :541; lib/app-context.tsx:592-603
- Proposta sem linha no código: a versão do texto do perfil (J6). Conferido em 04/12 por busca no código: o perfil
  grava só a data e a origem da autorização (lib/domain/types.ts:176-178).
