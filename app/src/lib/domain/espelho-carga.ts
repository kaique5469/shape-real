import { completedSets, loadOf, splitTypos } from "./sets";
import type { ExerciseLog } from "./types";

/**
 * Rodada 4 (R4-07 b): a carga que vai da série feita para a ficha, a mesma no fim do treino no celular do aluno
 * (`programWithFinishedLoads`, session-flow.ts) e no espelho do link (`topLoads`/`mirrorLoads`, transfer.ts).
 * Saiu de sets.ts na correção da revisão (peso): sets.ts está na raiz de todas as telas, e isto só serve à sessão e aos
 * links. Só importa sets.ts (que não importa nada), para /abrir e /receber não ganharem peso além do que usam.
 */

/**
 * Rodada 4 (R4-07 b): a carga de trabalho de um exercício num treino, a mesma no fim do treino (`programWithFinishedLoads`,
 * session-flow.ts) e no espelho do link (`topLoads`/`mirrorLoads`, transfer.ts). Só séries feitas (`completedSets`).
 *  - máquina assistida (`assistida`, `isAssisted` de volume.ts): a MENOR ajuda acima de 0 (30/25/20 → 20);
 *  - o resto: a maior carga sem as séries que parecem digitadas errado (`splitTypos`: 40/400/40 → 40).
 * null quando nenhuma série feita tem carga (peso corporal, tempo, nada marcado): sem carga não substitui a da ficha.
 */
export function cargaDeTrabalho(log: Pick<ExerciseLog, "sets">, opts: { assistida: boolean }): number | null {
  const feitas = completedSets(log);
  if (opts.assistida) {
    const ajudas = feitas.map(loadOf).filter((kg) => Number.isFinite(kg) && kg > 0);
    return ajudas.length ? Math.min(...ajudas) : null;
  }
  const cargas = splitTypos(feitas).kept.map(loadOf).filter((kg) => Number.isFinite(kg) && kg > 0);
  return cargas.length ? Math.max(...cargas) : null;
}

/** Acima desta carga na ficha (kg), um salto para mais de 2× não é espelhado sem confirmação (`cargaParaEspelhar`). */
export const ESPELHO_TETO_ABSOLUTO_KG = 20;

/**
 * Rodada 4 (R4-07 b): a carga que a ficha passa a mostrar depois de um treino, ou null quando ela não muda.
 *  - `nova` sem carga (0, negativa ou ilegível) ou igual à `atual` → null (não regrava à toa);
 *  - ficha com mais de 20 kg e `nova` acima do dobro (30 → 70) → null: num treino só, é mais provável erro de digitação
 *    que progressão (exatamente o dobro ainda espelha);
 *  - o mesmo salto CONFIRMADO pelo treino anterior desse exercício (`anterior`, a carga de trabalho do último treino
 *    antes deste que teve carga; `nova` até 2× ela) → `nova`. Correção da revisão da rodada 4: comparar só com a ficha
 *    prendia a ficha para sempre depois de um salto real (leg press de 30 na ficha e treinos de 70, 72,5, 75…: a
 *    referência nunca andava). Agora o 1º treino no patamar novo não muda a ficha e o 2º seguido muda;
 *  - ficha sem carga (`atual` 0, null ou ausente) → `nova`.
 */
export function cargaParaEspelhar(atual: number | null | undefined, nova: number, anterior?: number | null): number | null {
  if (!Number.isFinite(nova) || nova <= 0) return null;
  const a = typeof atual === "number" && Number.isFinite(atual) ? atual : 0;
  if (nova === a) return null;
  if (a > ESPELHO_TETO_ABSOLUTO_KG && nova > 2 * a) {
    const confirmado = typeof anterior === "number" && Number.isFinite(anterior) && anterior > 0 && nova <= 2 * anterior;
    if (!confirmado) return null;
  }
  return nova;
}

/**
 * Carga de trabalho de cada exercício de um treino (`cargaDeTrabalho`), a mesma no fim do treino (session-flow.ts) e no
 * espelho do link (`topLoads`, transfer.ts). O mesmo exercício duas vezes no treino: a maior carga (máquina assistida: a
 * menor ajuda). Exercício sem carga fica de fora. `ehAssistida` vem de quem chama (`isAssisted`, volume.ts), para este
 * arquivo continuar sem import de valor.
 */
export function cargasDoTreino(exercises: readonly Pick<ExerciseLog, "exerciseId" | "sets">[], ehAssistida: (exerciseId: string) => boolean): Map<string, number> {
  const top = new Map<string, number>();
  for (const e of exercises) {
    const assistida = ehAssistida(e.exerciseId);
    const kg = cargaDeTrabalho(e, { assistida });
    if (!kg || kg <= 0) continue;
    const antes = top.get(e.exerciseId);
    top.set(e.exerciseId, antes === undefined ? kg : assistida ? Math.min(antes, kg) : Math.max(antes, kg));
  }
  return top;
}
