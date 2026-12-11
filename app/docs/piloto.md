# Kit do piloto: 5 a 10 personais em 14 dias

O objetivo do piloto é descobrir se um personal de verdade usa o Shape Real com aluno de verdade, sem a gente segurar a mão dele. Ainda não é para vender: preço fica para depois do piloto.

## 1. O que conta como sucesso

| Etapa | O que é | Meta do piloto | Evento no app |
|---|---|---|---|
| Abriu | Entrou pelo link da mensagem | 8 de 10 | visita com `utm_campaign=piloto` |
| Testou | Abriu o painel com alunos de exemplo | 6 de 10 | `landing_cta_clicked` (porta personal) e `tester_started` |
| Ativou | Cadastrou pelo menos 1 aluno real | 4 de 10 | `student_created` |
| Entregou | Mandou a ficha para o celular de 1 aluno | 3 de 10 | `ficha_link_sent` |
| Pegou | O aluno registrou 2 treinos ou mais | 2 de 10 | `workout_completed` e `treinos_link_received` |

As metas são **hipótese**, não medida: servem para decidir o passo seguinte, não para prever.

**Como decidir no dia 14:**
- **Seguir:** 3 personais ou mais chegaram em "Entregou" e pelo menos 1 aluno chegou em "Pegou". O próximo passo é contas na nuvem e preço.
- **Corrigir:** muita gente abre mas ninguém cadastra aluno. O problema está no primeiro uso; as respostas da seção 6 dizem onde.
- **Repensar:** cadastram, mas nenhum aluno registra treino. O problema está do lado do aluno; antes de escalar, converse com 2 ou 3 alunos.

## 2. Quem chamar

- Personal autônomo com 5 a 30 alunos, que atende pelo WhatsApp e hoje manda ficha em PDF, foto ou planilha.
- Comece por quem você já conhece ou por indicação. Ela responde mais e dá retorno sincero.
- Evite, por enquanto, personal de grande academia com sistema próprio e quem só dá aula presencial sem ficha.

## 3. Links com UTM

Mande sempre o link do canal certo. A medição só guarda o caminho da página e esses parâmetros, nada de nome, telefone ou id (regra do app desde a rodada 4).

| Canal | Link |
|---|---|
| WhatsApp, conversa direta | `https://shape-real-app.vercel.app/?utm_source=whatsapp&utm_medium=dm&utm_campaign=piloto&utm_content=msg-a` |
| WhatsApp, versão B da mensagem | `https://shape-real-app.vercel.app/?utm_source=whatsapp&utm_medium=dm&utm_campaign=piloto&utm_content=msg-b` |
| Grupo de WhatsApp de personais | `https://shape-real-app.vercel.app/?utm_source=whatsapp&utm_medium=grupo&utm_campaign=piloto` |
| Instagram, direct | `https://shape-real-app.vercel.app/?utm_source=instagram&utm_medium=dm&utm_campaign=piloto` |
| Instagram, link da bio ou stories | `https://shape-real-app.vercel.app/?utm_source=instagram&utm_medium=bio&utm_campaign=piloto` |
| Indicação de um personal do piloto | `https://shape-real-app.vercel.app/?utm_source=indicacao&utm_medium=dm&utm_campaign=piloto` |

**Por que não um link por personal:** daria para saber exatamente quem ativou, mas um código por pessoa vira dado pessoal na medição. Para saber quem ativou, pergunte direto (seção 5) e anote na planilha da seção 7.

## 4. Mensagens

Troque `[nome]` e mande do seu número. Se for testar duas versões, alterne A e B e use o link da versão.

**Primeira mensagem, versão A (você conhece a pessoa)**
> Oi [nome]! Tô testando um app que eu fiz para personal mandar ficha e acompanhar aluno pelo celular, sem planilha. O aluno recebe a ficha num link, marca as séries e as cargas no treino, e você vê quem treinou na semana.
> Ainda é beta e é de graça. Topa testar 10 minutos e me dizer o que achou? Se não servir, pode falar sem dó.
> [link msg-a]

**Primeira mensagem, versão B (contato frio ou indicação)**
> Oi [nome], tudo bem? O [quem indicou] me passou seu contato. Estou chamando 10 personais para testar um app de ficha e acompanhamento de aluno pelo celular, antes de abrir para todo mundo.
> É grátis no teste. Em 2 minutos dá para ver o painel com alunos de exemplo, sem cadastro. Posso te mandar o link?

(Na B, mande o link só depois do "pode". Pedir licença antes aumenta a resposta em contato frio; isso é **hipótese** que a troca A/B vai medir.)

**Se respondeu "pode" ou "manda"**
> Aqui: [link]. Abre no celular e toca em "Ver o painel com alunos de exemplo". Quando quiser usar com um aluno seu, é o "Criar meu painel agora".

**Dia 2, se abriu mas não cadastrou aluno**
> E aí, deu para olhar? O teste que mais me ajuda é você cadastrar UM aluno de verdade e mandar a ficha para o celular dele pelo botão "Enviar para o celular". Leva uns 5 minutos. Se travar em alguma parte, me manda print que eu resolvo.

**Dia 2, se não respondeu**
> Oi [nome], só para não se perder aqui: [link]. Se não for o momento, tudo bem, me avisa que eu não insisto.

**Dia 5, se mandou ficha para um aluno**
> Vi aqui que deu certo mandar a ficha. O aluno já conseguiu abrir e registrar algum treino? Se ele tiver qualquer dificuldade, me conta exatamente onde, que isso vale ouro agora.

**Dia 10, pedido de conversa**
> [nome], o piloto fecha semana que vem. Topa 10 minutos de áudio ou ligação para me contar o que funcionou e o que atrapalhou? Pode ser no horário que for melhor para você.

**Dia 14, fechamento e indicação**
> Valeu demais por testar. Vou seguir com [o que você decidir mudar]. Se conhecer outro personal que manda ficha por PDF ou planilha e toparia testar, me passa o contato? O link dele é este: [link de indicação].

Não mande mais de 3 mensagens para quem não responde.

## 5. Roteiro do primeiro uso (10 minutos, por ligação ou áudio)

1. Abrir o link no celular e tocar em "Ver o painel com alunos de exemplo". Olhar a lista e abrir um aluno.
2. Voltar e tocar em "Criar meu painel agora".
3. Cadastrar um aluno de verdade (o nome basta; com o WhatsApp, a ficha já sai pronta para mandar).
4. Montar ou gerar a ficha e tocar em "Enviar para o celular de [aluno]".
5. Pedir para o aluno abrir o link e, no próximo treino, registrar as séries.
6. Combinar a volta: o aluno manda os treinos de volta por um link no WhatsApp; o personal abre o link (ou cola em "Recebeu um link do WhatsApp?") e vê na lista quem treinou.

**Avise antes, sempre:**
- No beta, os dados ficam no aparelho e no navegador onde foram criados. Trocar de celular, limpar o navegador ou usar outro navegador começa do zero. Use sempre o mesmo celular e o mesmo navegador.
- Para guardar uma cópia, use "Exportar planilha" no Histórico.
- É grátis durante o teste. Ninguém vai ser cobrado sem aviso.
- O app não substitui avaliação profissional; quem prescreve é o personal.

## 6. Perguntas para a conversa do dia 10

1. Em que momento você pensou "isso me poupa tempo"? E em que momento pensou em largar?
2. Seu aluno conseguiu abrir a ficha e registrar o treino sozinho? Onde ele travou?
3. O que você ainda faz fora do app (planilha, PDF, áudio) que gostaria de fazer nele?
4. Se custasse por mês, quanto seria razoável para você, e por quantos alunos?
5. Para quem você indicaria? Por quê?

Anote as frases do jeito que a pessoa disse. Elas viram texto da página inicial depois.

## 7. Como acompanhar

**Planilha simples, uma linha por personal:** canal, versão da mensagem, data do contato, respondeu (s/n), testou (s/n), cadastrou aluno (s/n), mandou ficha (s/n), aluno registrou treino (quantos), conversa do dia 10 (s/n), principal elogio, principal problema, indicou alguém (s/n).

**No PostHog:** painel [Piloto com personais](https://us.posthog.com/project/757609/dashboard/2491528), fixado no projeto. Contas de teste e o tráfego de verificação (`utm_source=qa-verificacao`) ficam fora de todos os cards. Janela de 14 dias por pessoa.

| Card | O que mostra |
|---|---|
| [Do convite ao personal recebendo treinos](https://us.posthog.com/project/757609/insights/PQOOGiKD) | Funil do personal: visita com `utm_campaign=piloto` → `landing_cta_clicked` → `student_created` → `ficha_link_sent` → `treinos_link_received`. As três últimas etapas só contam o uso real (`app_mode` local ou conta), não o painel de exemplo. |
| [Funil por canal](https://us.posthog.com/project/757609/insights/VOVuqZdo) | O mesmo funil, separado por `utm_source`. O canal é o da visita pelo link. |
| [Mensagem A x B](https://us.posthog.com/project/757609/insights/EudrZop7) | O mesmo funil, separado por `utm_content`. Com 10 pessoas mostra tendência, não vencedora. |
| [Alunos que pegaram o hábito](https://us.posthog.com/project/757609/insights/wAQt5Vzg) | Funil do aluno: `ficha_link_opened` → 1º `workout_completed` → 2º `workout_completed`, só aluno acompanhado por personal. |
| [Treinos de alunos por dia](https://us.posthog.com/project/757609/insights/KyQGzHVN) | Treinos registrados e envios dos treinos de volta ao personal (`treinos_link_sent`), por dia. |
| Erros por dia | O mesmo card do painel principal, numa seção que começa fechada. |

**Por que dois funis:** personal e aluno são pessoas diferentes, em celulares diferentes, e a medição não liga um ao outro, de propósito (nada de id, nome ou telefone). Por isso a etapa "Pegou" não dá para ver por personal: o funil do personal termina quando ele recebe os treinos do aluno, e o hábito do aluno aparece à parte. Quem é quem fica na planilha.

**O que ainda não foi visto ao vivo:** `treinos_link_received` e a marca `acompanhado` nunca chegaram ao projeto, porque nenhum uso real aconteceu desde a versão que as envia. Os filtros seguem o código e os testes, mas vale abrir o painel no dia 2 do piloto e conferir se a primeira pessoa aparece.

**O funil conta para menos, nunca para mais:** quem abre o link no navegador do Instagram e depois continua no Chrome vira duas pessoas na medição, e o funil perde essa pessoa no meio. Se a planilha mostrar mais ativações que o painel, a diferença provavelmente é essa.

**Cuidado com amostra pequena:** com 10 pessoas, uma ativação a mais ou a menos muda a taxa em 10 pontos. Leia o funil junto com as conversas, nunca sozinho.
