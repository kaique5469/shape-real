import type { ExerciseLog, SetLog } from "./types";

/**
 * Séries feitas de um exercício (marcadas e com repetições). Saiu de progression.ts na M-B (RM-10.2) para o
 * completude.ts (que entra na raiz pelo repository.ts) não levar o motor de progressão a toda rota.
 * progression.ts reexporta: nenhum importador antigo muda.
 *
 * Rodada 4 (F0, R4-07 b): `median`, `loadOf` e `splitTypos` também moram aqui (progression.ts reexporta `splitTypos`),
 * para o fim do treino (session-flow.ts) e o espelho do link (transfer.ts, que não pode levar o progression para
 * /abrir e /receber) usarem a mesma guarda de digitação. Este arquivo continua só com `import type`.
 * A carga de trabalho e o espelho da carga na ficha (`cargaDeTrabalho`, `cargaParaEspelhar`) moram em espelho-carga.ts
 * desde a correção da revisão: este arquivo está na raiz de todas as telas (completude.ts → repository.ts), e as contas
 * do espelho só servem ao fim do treino e aos links.
 */
export function completedSets(log: Pick<ExerciseLog, "sets">): SetLog[] {
  return log.sets.filter((s) => s.done && (s.reps ?? 0) > 0);
}

/** Carga da série em kg (sem carga = 0). */
export const loadOf = (s: Pick<SetLog, "loadKg">): number => s.loadKg ?? 0;

/** Mediana (lista vazia → NaN; quem chama garante ao menos um valor). */
export function median(xs: readonly number[]): number {
  const v = [...xs].sort((a, b) => a - b);
  const m = v.length >> 1;
  return v.length % 2 ? v[m]! : (v[m - 1]! + v[m]!) / 2;
}

/**
 * Guarda de digitação dentro do registro: com 3 séries ou mais, separa as séries cuja carga passa de 1,5× a mediana
 * de TODAS as séries do registro, desde que sejam minoria (14/140/14 → 140 sai; pirâmide 50/55/60 fica inteira).
 * Medir cada série contra a mediana das outras falhava com uma série mais leve: em 4/40/40 (ou aquecimento 15/50/50),
 * a mediana das outras duas de cada série de 40 é 22, e as séries reais é que eram descartadas. Uma série baixa nunca
 * é tratada como erro aqui (aquecimento é normal). Se metade ou mais pareceria erro, nada é ignorado.
 * Usada pela sugestão de carga (progression.ts), pela marca do treino na Evolução e no relatório (evolution.ts) e,
 * desde a rodada 4, pela carga de trabalho (`cargaDeTrabalho`, espelho-carga.ts).
 */
export function splitTypos(sets: SetLog[]): { kept: SetLog[]; ignored: SetLog[] } {
  if (sets.length < 3) return { kept: sets, ignored: [] };
  const m = median(sets.map(loadOf));
  if (m <= 0) return { kept: sets, ignored: [] };
  const typo = (s: SetLog) => loadOf(s) > 1.5 * m;
  const ignored = sets.filter(typo);
  if (!ignored.length || ignored.length * 2 >= sets.length) return { kept: sets, ignored: [] };
  return { kept: sets.filter((s) => !typo(s)), ignored };
}
