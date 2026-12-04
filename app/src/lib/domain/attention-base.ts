import { weekStart } from "./ids";

/**
 * Rodada 4 (peso): as contas de attention.ts que o resumo do aluno (`summarizeStudent`, data/repository.ts) e as telas
 * leves usam, sem os textos do painel. data/local.ts (e com ele repository.ts) está na raiz de TODAS as telas, pelo
 * app-context: importar attention.ts dali punha os textos de /alunos em todo primeiro carregamento. attention.ts
 * reexporta tudo daqui (nenhum importador antigo muda). Só importa ids.ts.
 */

/** Dias de calendário, no fuso do aparelho, entre a data e hoje (0 para hoje ou para uma data futura). */
export function calendarDaysSince(iso: string, now = new Date()): number {
  const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  const from = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const to = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  // round: um dia com mudança de horário tem 23 ou 25 horas.
  return Math.max(0, Math.round((to - from) / 86_400_000));
}

/** Meta da semana: a da ficha ativa ou, sem ela, a do perfil; null quando não há meta. */
export function weeklyGoal(programDaysPerWeek?: number | null, profileDaysPerWeek?: number | null): number | null {
  for (const v of [programDaysPerWeek, profileDaysPerWeek]) if (v && Number.isFinite(v) && v > 0) return Math.round(v);
  return null;
}

/** Treinos da semana corrente, de segunda a domingo: a mesma conta que o aluno vê no Hoje. */
export function sessionsThisWeek(startedAts: readonly string[], now = new Date()): number {
  const week = weekStart(now.toISOString());
  return startedAts.filter((t) => weekStart(t) === week).length;
}

/** Dor marcada pelo aluno num treino recente (`StudentSummary.dorRecente`): o exercício e o dia do treino. */
export interface DorRecente {
  exercicio: string;
  at: string;
}

/** Janela da dor recente em /alunos (R4-12 b): dias de calendário desde o treino com a dor marcada. */
export const DOR_RECENTE_DIAS = 14;

/**
 * Dor marcada ("Senti dor", R3-7) nos últimos DOR_RECENTE_DIAS dias, ou null (R4-12 b). Vale o treino mais recente com
 * dor; um treino mais novo com o mesmo exercício SEM dor apaga aquela dor (ele voltou a fazer sem marcar). Mesmo treino
 * com dor em mais de um exercício: o primeiro da ordem do treino. Data ilegível não conta.
 */
export function dorRecente(sessions: readonly { startedAt: string; exercises: readonly { exerciseId: string; name: string; pain?: boolean }[] }[], now = new Date()): DorRecente | null {
  const ordenadas = sessions.filter((s) => Number.isFinite(Date.parse(s.startedAt))).sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt));
  /** Exercícios feitos sem dor em treinos mais novos que o da vez (a lista anda do mais novo para o mais antigo). */
  const semDorDepois = new Set<string>();
  for (const s of ordenadas) {
    if (calendarDaysSince(s.startedAt, now) > DOR_RECENTE_DIAS) break;
    const comDor = s.exercises.find((e) => e.pain === true && !semDorDepois.has(e.exerciseId));
    if (comDor) return { exercicio: comDor.name, at: s.startedAt };
    for (const e of s.exercises) if (e.pain !== true) semDorDepois.add(e.exerciseId);
  }
  return null;
}
