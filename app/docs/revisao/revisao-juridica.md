# Revisão jurídica (LGPD) do Shape Real (beta)

**Para quem:** advogado(a) com prática em LGPD.
**Data do pacote:** 04/12/2026. **Versão do app no ar:** 148293e (beta gratuito). Textos copiados do código nessa data.
**Quem preparou:** a equipe técnica do app, sem formação jurídica. As referências a leis e resoluções abaixo são
pistas para você conferir, não conclusões nossas.

## Como responder

- Cada item tem **onde aparece**, o **texto de hoje** (ou a **proposta**, quando ainda não está no app), o que o código
  faz de fato e uma **pergunta**.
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
| Link no WhatsApp | ficha, dieta, treinos ou respostas do questionário (detalhe no J5) | quem tiver o link |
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
  > Os dados ficam neste aparelho até você apagar (Conta → Apagar dados deste aparelho) ou até o navegador limpar os dados do site. Não existe um prazo fixo de guarda: depende de você e do navegador. Quem usa este aparelho consegue ver o que está nele.
  >
  > A cópia de segurança é um arquivo com os seus dados, inclusive os de saúde (no aparelho do personal, também os dos alunos). Ela serve para levar tudo a outro aparelho. Guarde o arquivo com cuidado e não mande para outras pessoas. As fotos de evolução ficam só no aparelho: não entram na cópia.
  >
  > Apagar ou revogar respostas neste aparelho não apaga cópias de segurança feitas antes. Se uma cópia antiga for restaurada em outro aparelho, as respostas voltam. Apague as cópias antigas se não precisar delas.
- **Fatos (LIDO):** o app não tem senha própria; os dados e a cópia de segurança não são cifrados.
- **Pergunta:** o texto basta para o beta? Antes do uso comercial, é preciso alguma medida técnica (senha no app,
  cifra da cópia)?
- **Sua resposta:**

## J5 · Dado de saúde dentro do link (#d=)

- **Onde:** /privacidade, bloco "O que você manda pelo WhatsApp", e o texto de autorização do questionário (J7).
- **Texto de hoje:**
  > Ficha, dieta, treinos e respostas do questionário vão dentro do próprio link, depois do “#”: o conteúdo não passa pelo nosso servidor. Quem recebe guarda uma cópia no celular dele e nas cópias de segurança que fizer.
  >
  > Desfazer o vínculo ou apagar os seus dados não apaga a cópia de quem recebeu. Para o que você já enviou, peça a quem recebeu.
  >
  > **Quem tiver o link consegue ler o conteúdo (vai compactado, sem senha). Não encaminhe a mensagem. Limpar a barra de endereço não apaga a cópia que ficou no WhatsApp.**
- **O que vai em cada link (LIDO nos esquemas do código):**

| Link | Quem manda | O que vai dentro |
|---|---|---|
| Ficha (/abrir#d=) | personal → aluno | nome, telefone e CREF do personal; do aluno: nome, sexo, ano de nascimento, altura, peso, nível de atividade, objetivo, nível, dias por semana, minutos por treino, equipamento e **limitações** (texto livre, até 1.000 caracteres); a ficha de treino; a dieta; exercícios e alimentos criados pelo personal. **Novo nesta rodada:** um recado opcional do personal, até 280 caracteres, com a data. |
| Treinos (/receber#d=) | aluno → personal | nome do aluno; treinos com exercícios, cargas, repetições, anotações, sentimento, minutos e a marca **"Senti dor"**; peso e medidas. |
| Pedido de questionário (/questionario#d=) | personal → aluno | nome, telefone e CREF do personal; nome do aluno; quais partes responder. |
| Respostas do questionário (/receber#d=) | aluno → personal | todas as respostas, inclusive as de **saúde** (doenças, remédios, dores, gestação), só se o aluno autorizou; a autorização com data e versão do texto ("c1") e, para menor, o nome do responsável. Sem autorização, vai só a parte sem saúde. |

- **Por que o servidor não lê (LIDO, com referência técnica para conferir):** o navegador não envia ao servidor a parte
  do endereço depois do "#" (é a regra da web para o "fragmento", RFC 3986, seção 3.5). O app lê o conteúdo no
  próprio celular. A medição apaga o "#" e o que vem depois antes de enviar qualquer endereço ao PostHog. O conteúdo vai
  compactado e codificado para caber no link, **sem senha e sem cifra**. A mensagem fica nos dois celulares e nos
  backups do WhatsApp, fora do controle do app.
- **Pergunta 1:** o texto de hoje basta para o beta?
- **Pergunta 2:** link sem cifra com dado de saúde é aceitável no beta? Antes do uso comercial, é preciso cifra?
- **Pergunta 3:** o recado do personal é texto livre e pode conter dado de saúde. Precisa de algum aviso ao personal
  (por exemplo, "Não escreva dados de saúde no recado")? Ele nunca vai para a medição.
- **Sua resposta:**

## J6 · Consentimento no perfil (sem a versão do texto)

- **Onde e textos de hoje (LIDO):**
  - Cadastro do aluno pelo personal (caixa de marcar): "O aluno autorizou registrar estes dados de saúde"
  - Aluno que abre o link da ficha (frase logo acima do botão; o toque no botão registra a autorização): "Ao salvar,
    você autoriza guardar neste celular seus dados de treino e saúde enviados por {personal}." (variantes: "Ao
    atualizar, …" e "Ao atualizar ou criar o perfil, você autoriza guardar neste celular os dados de treino e saúde
    deste link, enviados por {personal}.")
  - Quem usa sozinho, ao salvar peso, medidas ou dieta pela primeira vez (caixa de marcar): "Autorizo guardar meus
    dados de saúde neste celular"
  - Conta, perfil (caixa de marcar): "Autorizo guardar meus dados de saúde (peso, medidas, fotos e dieta) para
    acompanhar meu treino. Fica neste celular; só vai para o personal o que você enviar."
- **Como a política descreve:**
  > Dados de saúde são tratados com consentimento específico, exclusivamente para montar e acompanhar o treino e a dieta. O app guarda a data da autorização e por qual caminho ela foi dada: […] No uso sem cadastro, a autorização nunca é registrada sozinha: ela depende sempre de uma dessas ações. Você pode revogar o consentimento a qualquer momento apagando os dados deste aparelho. O que você já enviou fica com quem recebeu.
- **Fato (LIDO):** o perfil grava a data e quem marcou, **mas não qual versão do texto** foi aceita. Só o questionário
  grava a versão ("c1"). **Proposta desta rodada:** gravar também a versão do texto do perfil, campo opcional.
- **Pergunta 1:** o toque em "Salvar" do aluno do link vale como consentimento específico e destacado (art. 11, I)?
- **Pergunta 2:** a caixa do personal ("o aluno autorizou") basta como registro do consentimento do aluno?
- **Pergunta 3:** gravar a versão do texto é necessário? Aprova a proposta?
- **Sua resposta:**

## J7 · Consentimento do questionário (texto versão "c1") e menor de idade

- **Onde:** fim do questionário que o aluno responde pelo link, antes de enviar. A versão "c1" é gravada com a data.
- **Texto de hoje ({personal} = nome do personal; {assinatura} = nome e CREF do personal):**
  > **Autorização para usar seus dados de saúde**
  >
  > Este questionário tem dados de saúde (doenças, remédios, dores, gestação). Pela LGPD, eles só podem ser usados com a sua autorização.
  > - **Quem recebe:** {assinatura}. As respostas não passam pelo servidor do Shape Real.
  > - **Para quê:** só para montar e acompanhar o seu treino e ver se é preciso falar com um médico antes de começar.
  > - **Como:** as respostas vão dentro do link que você manda pelo WhatsApp e ficam guardadas no celular de {personal} e nas cópias de segurança que {personal} fizer. Quem tiver o link consegue ler as respostas: não encaminhe essa mensagem para outras pessoas.
  > - **Seus direitos:** pedir para ver, corrigir ou apagar suas respostas e retirar esta autorização quando quiser, falando com {personal}.
  >
  > ☐ **Autorizo {personal} a guardar e usar minhas respostas de saúde para montar e acompanhar meu treino.**
  >
  > *Sem autorização, você pode enviar só o resto (objetivo, rotina e treino). As perguntas de saúde ficam para {personal} fazer pessoalmente.*
- **Menor de 18 anos (texto de hoje):**
  > Como você tem menos de 18 anos, seu responsável precisa autorizar também.
  >
  > ☐ **Sou responsável por {aluno} ({responsável}) e autorizo {personal} a guardar e usar estas respostas de saúde para montar e acompanhar o treino.**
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

- **Onde:** /privacidade (dois trechos), Conta (painel "Versão beta" e "Ambiente de teste") e rodapé do questionário.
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
  - erros técnicos;
  - o endereço da página sem o "#" e sem o código do link de teste;
  - dados técnicos que o PostHog manda por padrão, como tipo de aparelho, sistema e navegador (HIPÓTESE pelo
    comportamento do SDK);
  - um código aleatório guardado no navegador (chaves "ph_…" no armazenamento local; sem cookie), que muda ao apagar os
    dados do app. Sem conta, o PostHog não cria perfil de pessoa.
- **O que nunca vai (LIDO):** dado de saúde ou derivado dele (a marca de dor incluída), nome, telefone, e-mail, carga,
  texto digitado (o recado do personal incluído), identificadores de alunos e o conteúdo dos links. Gravação de tela,
  mapa de calor e "clique morto" estão desligados.
- **Aluno que abre o questionário pelo link (LIDO):** o código fica só na memória da página (some ao fechar) e o IP é
  enviado vazio. No projeto do PostHog, "Discard client IP data" está ligado desde 21/11 (registrado; o dono deve
  reconferir no painel).
- **Novo nesta rodada (decidido pelo dono, para você confirmar):** versão do app em todos os eventos; se a pessoa tem
  personal ou não (sim/não, sem nome nem id do personal); a resposta ao "Já enviei / Copiar de novo / Dispensar" do envio
  de treinos; faixas de dias entre o treino e o envio ("0", "1", "2-3", "4-7", ">7"); faixa do espaço usado no aparelho
  ("<50", "50-70", "70-90", ">90" %).
- **Pergunta 1:** o código aleatório é dado pessoal (pseudônimo)? Os textos de hoje descrevem bem a medição?
- **Pergunta 2:** os dados novos desta rodada precisam ser citados na política?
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
    PostHog; o servidor do app também manda ao PostHog os erros das suas rotas).
  - Hospedagem: Vercel (LIDO). Região: a padrão da Vercel, sem configuração no código; provavelmente EUA (HIPÓTESE,
    conferir no painel). A hospedagem vê o acesso às páginas (endereço sem o "#", IP, navegador).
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
- **Texto de hoje (diálogo "Apagar dados deste aparelho?"):**
  > Fichas, treinos, medidas, fotos e dieta serão apagados definitivamente. Se quiser guardar, faça a cópia de segurança antes. Digite APAGAR para confirmar.
  >
  > [botão] Apagar definitivamente
- **Texto de hoje (diálogo "Apagar tudo e recomeçar?", só no teste):**
  > Alunos, fichas, treinos, medidas, fotos e dietas deste aparelho são apagados, e o ambiente de teste volta ao início com os três alunos de exemplo.
- **Fatos (LIDO):** no aparelho do personal, "Apagar dados deste aparelho" apaga também todos os alunos, mas o texto
  não diz "alunos". O código da medição muda junto. Cópias de segurança e o que foi mandado pelo WhatsApp continuam.
- **Proposta desta rodada:** acrescentar "O que você já mandou pelo WhatsApp fica com quem recebeu."
- **Pergunta 1:** o texto atende ao pedido de eliminação no beta? Deve citar os alunos no aparelho do personal?
- **Pergunta 2:** aprova a proposta?
- **Sua resposta:**

## J15 · "Remover aluno" e "apagar as respostas do questionário"

- **Onde:** aparelho do personal, página do aluno → menu → "Remover aluno"; e "Apagar respostas" no Resumo do
  questionário (ou desmarcar a autorização em "Editar dados").
- **Texto de hoje (diálogo "Remover {primeiro}?"):**
  > A ficha, a dieta, os treinos registrados, as medidas e as fotos deste aluno são apagados. Não dá para desfazer. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
  >
  > [botão] Remover aluno
- **Proposta desta rodada:**
  > A ficha, a dieta, os treinos registrados, as medidas e as fotos deste aluno são apagados deste aparelho. O que você já mandou para o celular de {nome} continua lá. Não dá para desfazer. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
- **Texto de hoje (desmarcar a autorização de saúde):**
  > As respostas de saúde do questionário e as liberações registradas serão apagadas. Cópias de segurança feitas antes continuam com esses dados. Apague os arquivos se não precisar deles.
- **Pergunta 1:** aprova os textos de hoje e a proposta?
- **Pergunta 2:** quando o aluno pede ao personal para apagar, isso basta para o direito de eliminação, já que o app
  não alcança as cópias que o aluno ou o personal mandaram?
- **Sua resposta:**

## J16 · Feedback pelo WhatsApp

- **Fato (LIDO):** "Dar feedback" abre o WhatsApp com a mensagem pronta para um número do projeto, definido na
  publicação do app (não escrito aqui). Quem manda revela o próprio número e escreve texto livre. A medição registra só
  o tema escolhido e o tamanho do texto, nunca o texto.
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

---

## O que o dono precisa preencher (antes ou junto da revisão)

1. **Controlador:** nome completo ou razão social, e CPF ou CNPJ se o advogado pedir. [PREENCHER]
2. **Canal dos titulares:** um e-mail (ou outro canal) para pedidos de acesso, correção e exclusão, e quem responde.
   [PREENCHER]
3. **Encarregado:** nome e contato, ou a dispensa, conforme o J3. [PREENCHER]
4. **PostHog, no painel:** confirmar a região do projeto (EUA), que "Discard client IP data" continua ligado, o prazo de
   guarda dos eventos e se há contrato de tratamento de dados aceito. [PREENCHER]
5. **Vercel, no painel:** a região onde o app roda e se há contrato de tratamento de dados aceito. [PREENCHER]
6. **Número do WhatsApp de feedback:** de quem é (pessoa ou empresa). Não precisa escrever o número. [PREENCHER]
7. **Idade mínima** para usar o app sem personal. [PREENCHER]
8. **Foro** (cidade e estado) para os Termos. [PREENCHER]
9. **Data de vigência** das versões revisadas da política e dos Termos. [PREENCHER]
10. **Quem revisou:** nome, OAB e data, para registro interno. [PREENCHER]

## Apêndice · Onde está cada texto no código (arquivo:linha, em 04/12/2026)

Caminhos a partir de src/.
- J1: app/(site)/privacidade/page.tsx:106
- J2: app/(site)/privacidade/page.tsx:24, :61-65, :74-76
- J4: app/(site)/privacidade/page.tsx:19-41; sem cifra: lib/share-link.ts:3-4 (nenhum uso de cifra no código)
- J5: app/(site)/privacidade/page.tsx:47-55; esquemas: lib/domain/transfer.ts:196-232 (ficha e treinos), lib/domain/questionario-link.ts:318-341 (pedido e respostas); compactação: lib/share-link.ts:3-4 e :49; o "#" fora da medição: lib/posthog-init.ts (cleanUrl)
- J6: components/student-form.tsx:433; app/abrir/page.tsx:200-201; components/views/diet-view.tsx:1073; components/views/evolution-view.tsx:301; app/(painel)/conta/page.tsx:318-319; app/(site)/privacidade/page.tsx:69-88; campos gravados: lib/domain/types.ts:169-171
- J7: lib/questionario-flow.ts:430-431, :452-465, :485; versão "c1": lib/domain/anamnese-types.ts:12; tela: components/anamnese/questionario-form.tsx:1240-1275
- J8: app/(site)/privacidade/page.tsx:69
- J9: app/(site)/privacidade/page.tsx:27-28, :61-65, :99-102; app/(painel)/conta/page.tsx:412 e :428; rodapé do questionário: lib/questionario-flow.ts:413; configuração: lib/posthog-init.ts; lista fechada de propriedades: lib/analytics-props.ts:17
- J10 e J11: next.config.ts:50-55 (caminho até o PostHog nos EUA); lib/posthog-server.ts; app/(site)/privacidade/page.tsx:99
- J12: app/(site)/privacidade/page.tsx:31-32 e :117
- J13: app/(site)/termos/page.tsx:9-34
- J14: app/(painel)/conta/page.tsx:522, :564-565, :586-588
- J15: components/aluno/aluno-pagina.tsx:367-372; lib/domain/anamnese-perfil.ts:114 e :117
- J16: components/tester.tsx:89-105
- J17: app/(site)/privacidade/page.tsx:92-95
- J18: app/(site)/privacidade/page.tsx:13 e :15; app/(site)/termos/page.tsx:9-10
- J19: app/(painel)/conta/page.tsx:187 e :531; lib/app-context.tsx:572-584
- Propostas sem linha no código: o recado do personal (J5), a versão do texto do perfil (J6), os dados novos da medição
  (J9) e os textos novos do J14 e do J15.
