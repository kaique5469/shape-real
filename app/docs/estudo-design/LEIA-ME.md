# Estudo de design · 11/12/2026

Estudo feito por agentes a partir do estudo básico do dono (PDF) e do app no ar
(0bb551e). Objetivo: levar o "Código das anilhas" (`app/DESIGN.md`) para o app
inteiro, com cara própria e pensado para celular. **Só documentação e maquetes;
nada daqui está no código ainda.**

## O que manda, em ordem

1. `decisoes-finais.md`: decisões finais (DF 1 a 28). Valem sobre o plano e a crítica.
2. `plano-de-design.md`: plano já com as decisões aplicadas. Seções 1 a 8 e
   "Mudanças depois da crítica". Marcas: MEDIDO / ESTIMADO / HIPÓTESE;
   [SIM DO DONO], [BLOQUEADO 4 E 5] (decisões 4 e 5 do `DECISIONS.md` de
   04/12) e [DIA 14].
3. `critica.md`: a crítica adversarial do primeiro plano e o que ela mediu.
4. `revisao-das-maquetes.md`: o que a revisão visual corrigiu e as ressalvas
   que ficaram.

## Para ver

- `folhas/`: seis folhas de telas (aluno, fim do treino e cartão, chegada da
  ficha, personal, miolo, kit). Estão em JPEG 1x; o original 2x ficou no rascunho.
- `maquetes/*.html`: as telas em HTML, que abrem direto no navegador. As fontes
  vêm de `app/public/fonts/`. O kit completo está no fim de `miolo.html`.
- `frentes/`: os sete relatórios de origem (tarefas medidas no app, momentos,
  Sessão/Hoje, personal, dieta, código aberto, sistema visual).

## Avisos

- Os dados das maquetes são de demonstração: Beatriz Lima, Camila Duarte,
  CREF 000000-G/SP, semana de 07 a 13/12/2026. A turma, as cargas e a escada
  da Evolução foram inventadas para fechar a conta.
- O domínio `app.shapereal.com.br` que aparece na prévia do link é
  ilustrativo. O app está em `shape-real-app.vercel.app`, e comprar um domínio
  é decisão de gasto do dono.
- Caminhos `<rascunho>/…` dentro dos relatórios apontam para a pasta de
  trabalho da sessão. Ela não está no repositório; o que importa foi copiado
  para cá.
- Nada foi testado num iPhone ou Android de verdade. As medidas do Safari e do
  teclado são HIPÓTESE até alguém testar com o aparelho na mão (plano, seção 8).
