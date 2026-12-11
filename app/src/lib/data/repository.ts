import type { Food } from "@/lib/domain/foods";
import { dorRecente, sessionsThisWeek, weeklyGoal } from "@/lib/domain/attention-base";
import { weekStart } from "@/lib/domain/ids";
import { completude, parciaisNaSemana } from "@/lib/domain/completude";
import type {
  BodyMetric,
  DietPlan,
  Exercise,
  Invite,
  PhotoPose,
  Profile,
  Program,
  ProgressPhoto,
  Session,
  StudentDraft,
  StudentSummary,
} from "@/lib/domain/types";

/**
 * Contrato único de dados. Duas implementações:
 *  - LocalRepository: navegador (localStorage + IndexedDB) — modo local e demonstração;
 *  - SupabaseRepository: Postgres com RLS — contas reais, personal ↔ aluno.
 * As telas só conhecem este contrato.
 */
export interface Repository {
  readonly mode: "local" | "supabase";
  /**
   * O que este armazenamento permite:
   *  - invites: convite por código funciona entre aparelhos (só com contas na nuvem);
   *  - managedStudents: o personal cadastra o aluno direto, sem o aluno ter conta.
   */
  readonly capabilities: { invites: boolean; managedStudents: boolean };

  getProfile(userId: string): Promise<Profile | null>;
  saveProfile(profile: Profile): Promise<Profile>;

  listPrograms(ownerId: string): Promise<Program[]>;
  getProgram(id: string): Promise<Program | null>;
  /**
   * `keepUpdatedAt`: grava sem marcar como edição da ficha (finalizar treino, copiar a carga que o aluno fez,
   * restaurar a cópia). `updatedAt` = última edição de CONTEÚDO: o registro de envio e o eco dependem disso.
   */
  saveProgram(program: Program, opts?: { keepUpdatedAt?: boolean }): Promise<Program>;
  deleteProgram(id: string): Promise<void>;
  setActiveProgram(ownerId: string, programId: string): Promise<void>;

  listSessions(userId: string, opts?: { limit?: number }): Promise<Session[]>;
  saveSession(session: Session): Promise<Session>;
  deleteSession(id: string): Promise<void>;

  listMetrics(userId: string): Promise<BodyMetric[]>;
  saveMetric(metric: BodyMetric): Promise<BodyMetric>;
  deleteMetric(id: string): Promise<void>;

  listPhotos(userId: string): Promise<ProgressPhoto[]>;
  addPhoto(userId: string, image: Blob, meta: { date: string; pose: PhotoPose }): Promise<ProgressPhoto>;
  deletePhoto(photo: ProgressPhoto): Promise<void>;

  getDiet(ownerId: string): Promise<DietPlan | null>;
  /** `keepUpdatedAt`: grava sem marcar como edição da dieta (restaurar a cópia). */
  saveDiet(diet: DietPlan, opts?: { keepUpdatedAt?: boolean }): Promise<DietPlan>;

  listStudents(coachId: string): Promise<StudentSummary[]>;
  /** Cadastra um aluno sem conta, já vinculado ao personal (requer capabilities.managedStudents). */
  createStudent(coachId: string, draft: StudentDraft): Promise<Profile>;
  /** Convite geral do personal ou, com `studentId`, do cadastro de um aluno sem conta (só na nuvem). */
  createInvite(coachId: string, studentId?: string): Promise<Invite>;
  acceptInvite(code: string, studentId: string): Promise<{ coachName: string }>;
  unlinkStudent(coachId: string, studentId: string): Promise<void>;
  getCoach(studentId: string): Promise<{ id: string; name: string } | null>;

  /** Exercícios e alimentos criados pelo usuário. */
  listCustomExercises(ownerId: string): Promise<Exercise[]>;
  saveCustomExercise(ownerId: string, exercise: Exercise): Promise<Exercise>;
  deleteCustomExercise(ownerId: string, id: string): Promise<void>;
  listCustomFoods(ownerId: string): Promise<Food[]>;
  saveCustomFood(ownerId: string, food: Food): Promise<Food>;
  deleteCustomFood(ownerId: string, id: string): Promise<void>;

  /** Treinos finalizados sem rede que ainda não subiram (só na nuvem). */
  pendingCount?(): number;
  /** Tenta enviar o que ficou pendente; devolve quantos ainda faltam. */
  flushPending?(): Promise<number>;

  recordUpgradeIntent(userId: string, plan: string): Promise<void>;
  /**
   * LGPD: exclusão definitiva da conta e de todos os dados do usuário (no personal, também o cadastro de um
   * aluno sem conta). Apaga junto o registro de envio deste aparelho (`clearDeliveryKeys`).
   */
  deleteAccount(userId: string): Promise<void>;
}

export class DataError extends Error {
  constructor(
    message: string,
    public readonly code: "not_found" | "forbidden" | "invalid" | "limit" | "network" = "invalid",
  ) {
    super(message);
  }
}

/** Resumo de aluno calculado a partir das sessões — usado pelas duas implementações. */
export function summarizeStudent(
  profile: Profile,
  linkedAt: string,
  sessions: Session[],
  programs: Program[],
  metrics: BodyMetric[],
  now = new Date(),
): StudentSummary {
  const t = now.getTime();
  const day = 86_400_000;
  const sorted = [...sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  const withWeight = [...metrics].filter((m) => m.weightKg).sort((a, b) => b.date.localeCompare(a.date));
  const latest = withWeight[0]?.weightKg ?? profile.weightKg ?? null;
  const cutoff = new Date(t - 28 * day).toISOString().slice(0, 10);
  const older = withWeight.find((m) => m.date <= cutoff) ?? withWeight[withWeight.length - 1];
  const active = programs.find((x) => x.active);
  return {
    profile,
    linkedAt,
    lastSessionAt: sorted[0]?.startedAt ?? null,
    sessions7d: sessions.filter((s) => t - new Date(s.startedAt).getTime() <= 7 * day).length,
    sessions28d: sessions.filter((s) => t - new Date(s.startedAt).getTime() <= 28 * day).length,
    activeProgramName: programs.find((p) => p.active)?.name ?? null,
    activeProgram: (() => {
      const p = programs.find((x) => x.active);
      return p ? { id: p.id, name: p.name, createdAt: p.createdAt, updatedAt: p.updatedAt, durationWeeks: p.durationWeeks, days: p.days.length } : null;
    })(),
    latestWeightKg: latest,
    weightDelta28d: latest && older?.weightKg && older !== withWeight[0] ? Math.round((latest - older.weightKg) * 10) / 10 : null,
    // Calculados aqui, com os dados já carregados: /alunos não busca treinos e ficha de cada aluno de novo.
    sessionsWeek: sessionsThisWeek(sessions.map((s) => s.startedAt), now),
    // Fase 2 do redesenho (11/12): as letras da semana, na ordem em que foram feitas, para /alunos mostrar as mesmas
    // plaquinhas que o aluno vê no Hoje. Posição na ficha ativa quando o treino é dela; senão, null (a tela usa a letra).
    treinosSemana: (() => {
      const semana = weekStart(now.toISOString());
      return [...sessions]
        .filter((s) => weekStart(s.startedAt) === semana)
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt))
        .map((s) => {
          const i = active && s.programId === active.id && s.dayKey ? active.days.findIndex((d) => d.key === s.dayKey) : -1;
          return { dayKey: s.dayKey ?? null, posicao: i >= 0 ? i : null };
        });
    })(),
    weeklyGoal: weeklyGoal(active?.daysPerWeek, profile.daysPerWeek),
    partialWeek: parciaisNaSemana(sessions, now),
    // Rodada 4 (R4-12): o último treino recebido foi parcial (desempate na lista, nunca motivo de "Chamar") e a dor
    // marcada nos últimos 14 dias que nenhum treino mais novo desfez (pendência e motivo de mensagem).
    ultimoParcial: ultimoParcial(sorted[0]),
    dorRecente: dorRecente(sessions, now),
  };
}

/** Séries feitas e planejadas do treino, só quando ele é "parcial" (abaixo de metade das planejadas); senão null. */
function ultimoParcial(s: Session | undefined): { feitas: number; planejadas: number } | null {
  if (!s) return null;
  const c = completude(s);
  return c.parcial && c.planejadas !== null ? { feitas: c.feitas, planejadas: c.planejadas } : null;
}
